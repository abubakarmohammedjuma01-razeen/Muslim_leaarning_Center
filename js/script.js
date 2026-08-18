const completeLesson = document.getElementById("completeLesson");

if (completeLesson) {

    completeLesson.addEventListener("click", function () {

        completeLesson.textContent = "✓ Lesson Completed";

        completeLesson.disabled = true;

        completeLesson.style.opacity = "0.7";

        const progressFill =
            document.querySelector(".lesson-progress-fill");

        if (progressFill) {
            progressFill.style.width = "6.67%";
        }

        const progressText =
            document.querySelector(".lesson-progress small");

        if (progressText) {
            progressText.textContent = "6.67% Complete";
        }

    });

}