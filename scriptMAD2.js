const evaluate = function (event) {
    event.preventDefault();
    const sgaa1 = document.getElementById('gaa1').value.trim();
    const sgaa2 = document.getElementById('gaa2').value.trim();
    const sqz1 = document.getElementById('qz1').value.trim();
    const sqz2 = document.getElementById('qz2').value.trim();
    const sf = document.getElementById('f').value.trim();
    if (!sgaa1 || !sgaa2 || !sqz1 || !sqz2) {
        alert("Except for Final Exam, all other fields are required!")
    }
    else if (!sf) {
        const gaa1 = Number(sgaa1);
        const gaa2 = Number(sgaa2);
        const qz1 = Number(sqz1);
        const qz2 = Number(sqz2);
        if (Number.isNaN(gaa1) || Number.isNaN(gaa2) || Number.isNaN(qz1) || Number.isNaN(qz2)) {
            alert("What are you trying to do, anon? That's why you fail!")
        }
        else {
            // Final course score T =  0.05 GAA1 + 0.05 GAA2 + Max(0.35F + 0.25 Qz1 + 0.3 Qz2, 0.5F + 0.3 Best(Qz1, Qz2))
            const t = document.getElementById("t")
            const baseVal = 0.05 * gaa1 + 0.05 * gaa2;
            const temp = (baseVal) + Math.max(0.3 * Math.max(qz1, qz2), (0.25 * qz1 + 0.3 * qz2));
            const fval1 = (40 - (baseVal + 0.3 * Math.max(qz1, qz2))) / 0.5;
            const fval2 = (40 - (baseVal + (0.25 * qz1 + 0.3 * qz2))) / 0.35;
            const minto40 = Math.min(fval1, fval2)
            const fval3 = (50 - (baseVal + 0.3 * Math.max(qz1, qz2))) / 0.5;
            const fval4 = (50 - (baseVal + (0.25 * qz1 + 0.3 * qz2))) / 0.35;
            const minto50 = Math.min(fval3, fval4)
            const fval5 = (60 - (baseVal + 0.3 * Math.max(qz1, qz2))) / 0.5;
            const fval6 = (60 - (baseVal + (0.25 * qz1 + 0.3 * qz2))) / 0.35;
            const minto60 = Math.min(fval5, fval6)
            const fval7 = (70 - (baseVal + 0.3 * Math.max(qz1, qz2))) / 0.5;
            const fval8 = (70 - (baseVal + (0.25 * qz1 + 0.3 * qz2))) / 0.35;
            const minto70 = Math.min(fval7, fval8)
            const fval9 = (80 - (baseVal + 0.3 * Math.max(qz1, qz2))) / 0.5;
            const fval10 = (80 - (baseVal + (0.25 * qz1 + 0.3 * qz2))) / 0.35;
            const minto80 = Math.min(fval9, fval10)
            const fval11 = (90 - (baseVal + 0.3 * Math.max(qz1, qz2))) / 0.5;
            const fval12 = (90 - (baseVal + (0.25 * qz1 + 0.3 * qz2))) / 0.35;
            const minto90 = Math.min(fval11, fval12)
            const fval13 = (100 - (baseVal + 0.3 * Math.max(qz1, qz2))) / 0.5;
            const fval14 = (100 - (baseVal + (0.25 * qz1 + 0.3 * qz2))) / 0.35;
            const minto100 = Math.min(fval13, fval14)
            if (temp < 40) {
                t.parentElement.innerHTML = `<h5>You can score</h5><ul><li>To Pass: ${minto40 <= 100 ? minto40 : "Not possible"}</li><li>To score 50: ${minto50 <= 100 ? minto50 : "Not possible"}</li><li>To score 60: ${minto60 <= 100 ? minto60 : "Not possible"}</li><li>To score 70: ${minto70 <= 100 ? minto70 : "Not possible"}</li><li>To score 80: ${minto80 <= 100 ? minto80 : "Not possible"}</li><li>To score 90: ${minto90 <= 100 ? minto90 : "Not possible"}</li><li>To score 100: ${minto100 <= 100 ? minto100 : "Not possible"}</li></ul>`
            } else if (temp < 50) {
                t.parentElement.innerHTML = `<h5>You can score</h5><ul><li>To score 50: ${minto50 <= 100 ? minto50 : "Not possible"}</li><li>To score 60: ${minto60 <= 100 ? minto60 : "Not possible"}</li><li>To score 70: ${minto70 <= 100 ? minto70 : "Not possible"}</li><li>To score 80: ${minto80 <= 100 ? minto80 : "Not possible"}</li><li>To score 90: ${minto90 <= 100 ? minto90 : "Not possible"}</li><li>To score 100: ${minto100 <= 100 ? minto100 : "Not possible"}</li></ul>`
            } else if (temp < 60) {
                t.parentElement.innerHTML = `<h5>You can score</h5><ul><li>To score 60: ${minto60 <= 100 ? minto60 : "Not possible"}</li><li>To score 70: ${minto70 <= 100 ? minto70 : "Not possible"}</li><li>To score 80: ${minto80 <= 100 ? minto80 : "Not possible"}</li><li>To score 90: ${minto90 <= 100 ? minto90 : "Not possible"}</li><li>To score 100: ${minto100 <= 100 ? minto100 : "Not possible"}</li></ul>`
            } else if (temp < 70) {
                t.parentElement.innerHTML = `<h5>You can score</h5><ul><li>To score 70: ${minto70 <= 100 ? minto70 : "Not possible"}</li><li>To score 80: ${minto80 <= 100 ? minto80 : "Not possible"}</li><li>To score 90: ${minto90 <= 100 ? minto90 : "Not possible"}</li><li>To score 100: ${minto100 <= 100 ? minto100 : "Not possible"}</li></ul>`
            } else if (temp < 80) {
                t.parentElement.innerHTML = `<h5>You can score</h5><ul><li>To score 80: ${minto80 <= 100 ? minto80 : "Not possible"}</li><li>To score 90: ${minto90 <= 100 ? minto90 : "Not possible"}</li><li>To score 100: ${minto100 <= 100 ? minto100 : "Not possible"}</li></ul>`
            } else if (temp < 90) {
                t.parentElement.innerHTML = `<h5>You can score</h5><ul><li>To score 90: ${minto90 <= 100 ? minto90 : "Not possible"}</li><li>To score 100: ${minto100 <= 100 ? minto100 : "Not possible"}</li></ul>`
            } else if (temp < 100) {
                t.parentElement.innerHTML = `<h5>You can score</h5><ul><li>To score 100: ${minto100 <= 100 ? minto100 : "Not possible"}</li></ul>`
            }
            t.value = temp;
        }
    }
    else {
        const f = Number(sf)
        const gaa1 = Number(sgaa1);
        const gaa2 = Number(sgaa2);
        const qz1 = Number(sqz1);
        const qz2 = Number(sqz2);
        if (Number.isNaN(gaa1) || Number.isNaN(gaa2) || Number.isNaN(qz1) || Number.isNaN(qz2) || Number.isNaN(f)) {
            alert("What are you trying to do, anon? That's why you fail!")
        }
        else {
            const t = document.getElementById("t")
            // Final course score T =  0.05 GAA1 + 0.05 GAA2 + Max(0.35F + 0.25 Qz1 + 0.3 Qz2, 0.5F + 0.3 Best(Qz1, Qz2))
            const temp = 0.05 * gaa1 + 0.05 * gaa2 + Math.max(0.5 * f + 0.3 * Math.max(qz1, qz2), 0.35 * f + (0.25 * qz1 + 0.3 * qz2));
            t.value = temp;
        }
    }
}



document.getElementById('submit').addEventListener('click', evaluate);
