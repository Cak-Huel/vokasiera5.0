document.addEventListener("DOMContentLoaded", () => {
  // Logika baru: Menangani pemilihan jawaban
  document.querySelectorAll(".quiz-question").forEach((questionContainer) => {
    let selectedOption = null;
    const options = questionContainer.querySelectorAll(".quiz-option");
    const checkBtn = questionContainer.querySelector(".check-answer-btn");

    // Awalnya tombol Cek Jawaban nonaktif
    checkBtn.disabled = true;

    options.forEach((option) => {
      option.addEventListener("click", () => {
        // Hapus seleksi sebelumnya (jika ada)
        options.forEach((btn) => btn.classList.remove("selected-answer"));

        // Tandai yang baru dipilih
        option.classList.add("selected-answer");
        selectedOption = option.dataset.option;

        // Aktifkan tombol Cek Jawaban
        checkBtn.disabled = false;
      });
    });

    // Logika baru: Menangani pengecekan jawaban
    checkBtn.addEventListener("click", () => {
      if (!selectedOption) return; // Jika belum ada yang dipilih

      // Matikan semua tombol pilihan
      options.forEach((btn) => {
        btn.disabled = true;
      });

      // Matikan tombol Cek Jawaban setelah diklik
      checkBtn.disabled = true;

      // Ambil elemen-elemen penting
      const correctAnswer = questionContainer.dataset.correct;
      const feedbackEl = questionContainer.querySelector(".quiz-feedback");
      const explanationsEl =
        questionContainer.querySelector(".quiz-explanations");
      const selectedButton = questionContainer.querySelector(
        `.quiz-option[data-option="${selectedOption}"]`
      );

      // Tampilkan umpan balik (Benar/Salah)
      feedbackEl.classList.remove("hidden");
      if (selectedOption === correctAnswer) {
        feedbackEl.textContent = "Jawaban Anda Benar!";
        feedbackEl.classList.add("text-green-600");
        selectedButton.classList.add("correct-answer");
      } else {
        feedbackEl.textContent = "Jawaban Anda Kurang Tepat.";
        feedbackEl.classList.add("text-red-600");
        selectedButton.classList.add("wrong-answer");

        // Tampilkan juga jawaban yang benar
        const correctButton = questionContainer.querySelector(
          `.quiz-option[data-option="${correctAnswer}"]`
        );
        if (correctButton) {
          correctButton.classList.add("correct-answer");
        }
      }

      // Tampilkan semua penjelasan
      explanationsEl.classList.remove("hidden");

      // Beri highlight pada penjelasan
      explanationsEl
        .querySelectorAll(".quiz-explanation")
        .forEach((explanation) => {
          const option = explanation.dataset.option;
          if (option === correctAnswer) {
            // Penjelasan yang benar = hijau
            explanation.classList.add("border-green-500", "bg-green-50");
          } else if (option === selectedOption) {
            // Penjelasan yang dipilih tapi salah = merah
            explanation.classList.add("border-red-500", "bg-red-50");
          }
        });
    });
  });
});
