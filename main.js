// ==UserScript==
// @name         Sisu grade helper
// @version      2026-04-22
// @description  Generates exportable forms and distributions of grades in Sisu.
// @match        https://sisu.aalto.fi/student/profile/attainments
// @author       Henri A.
// ==/UserScript==

(function() {
    "use strict";

    setTimeout(() => {
        const courses = [...document.querySelectorAll(".expandable__title__container")].map(item => {
            const title = item.querySelector(".expandable__title__text").innerText;
            const match = /(.+)\s\((\d+)\s(?:op|cr|sp)\)/.exec(title);
            let grade = item.querySelectorAll(".fudis-dl-item-details__compact__content")[1].innerText.split(" ", 1)[0];
            let pass = true;
            if (!isNaN(grade)) {
                grade = parseInt(grade);
                pass = grade > 0;
            } else {
                if (!["hyv.", "pass", "g"].includes(grade.toLowerCase())) pass = false;
                grade = null;
            }
            return {
                name: match[1],
                credits: parseInt(match[2]),
                code: item.querySelector(".fudis-body-text.fudis-body-text__left.fudis-body-text__md-regular.fudis-body-text__default").innerText.split(" | ", 1)[0],
                date: item.querySelectorAll(".fudis-dl-item-details__compact__content")[0].innerText,
                grade: grade,
                pass: pass,
            };
        });

        const distr = [null, 0, 1, 2, 3, 4, 5].map(grade => [grade, courses.filter(c => c.grade === grade)]);

        const section = document.createElement("fudis-section");
        section.style.marginTop = "50px";
        section.style.whiteSpace = "pre";
        section.style.fontFamily = "monospace";

        const get_level = code => {
            const m = code.match(/[A-Z]+-([A-E]).*/);
            if (!m) return "#";
            return m[1];
        };

        section.innerHTML += "=== JSON dump ===\n";
        section.innerHTML += JSON.stringify(courses, null, 2);
        section.innerHTML += "\n\n=== CSV dump ===\n";
        section.innerHTML += "name,code,credits,date,grade,pass\n";
        section.innerHTML += courses.map(c => `"${c.name}",${c.code},${c.credits},${c.date},${c.grade},${c.pass}`).join("\n");
        section.innerHTML += "\n\n=== Distributions ===\n";
        section.innerHTML += distr.map(([grade, courses]) => `<b>${grade === null? "-" : grade}:</b> ${courses.map(c => get_level(c.code)).sort().join("") + (courses.length? " " : "")}(${courses.length})`).join("\n");
        section.innerHTML += "\n\n";
        section.innerHTML += distr.map(([grade, courses]) => `<b>${grade === null? "-" : grade}:</b>\n` + courses.sort((a, b) => get_level(b.code) - get_level(a.code)).map(c => `  ${c.code} ${c.name} (${c.credits} op)`).join("\n")).join("\n");

        document.querySelector("section#fudis-section-5 fudis-section-content.fudis-section-content").appendChild(section);
    }, 1500); // <-- adjust this if the page does not load fast enough
})();