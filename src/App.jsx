import "./App.css";
import { useState } from "react";
import { Film, RefreshCw, Send } from "lucide-react";
import { movies } from "@/lib/data";

function App() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [checkedMovie, setCheckedMovies] = useState("");
  const [comment, setComment] = useState("");
  const [submited, setSubmited] = useState(false);
  const [errorMessage, setErrorMessage] = useState({
    username: "",
    email: "",
    checkedMovie: "",
    comment: "",
  });

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleSubmit = (e) => {
    e.preventDefault();

    let hasError = false;
    const hasErrorMessage = {
      username: "",
      email: "",
      checkedMovie: "",
      comment: "",
    };

    if (!username.trim()) {
      hasErrorMessage.username = "โปรดใส่ชื่อของคุณ";
      hasError = true;
    }

    if (!email.trim()) {
      hasErrorMessage.email = "โปรดใส่อีเมลของคุณ";
      hasError = true;
    } else if (!emailRegex.test(email)) {
      hasErrorMessage.email = "รูปแบบอีเมลไม่ถูกต้อง";
      hasError = true;
    }

    if (!checkedMovie) {
      hasErrorMessage.checkedMovie = "โปรดเลือกหนังที่คุณชอบ";
      hasError = true;
    }

    if (!comment.trim()) {
      hasErrorMessage.comment = "โปรดใส่ความคิดเห็น";
      hasError = true;
    }

    setErrorMessage(hasErrorMessage);

    if (!hasError) {
      setSubmited(true);
    }
  };

  const handleReset = () => {
    setUsername("");
    setEmail("");
    setCheckedMovies("");
    setComment("");
    setErrorMessage({
      username: "",
      email: "",
      checkedMovie: "",
      comment: "",
    });
    setSubmited(false);
  };

  return (
    <>
      {/* Header */}
      <header className="flex flex-col p-[24px] w-[446px] bg-linear-to-r from-purple-700 to-indigo-600">
        <div className="flex flex-row items-center gap-2 h-[32px] text-2xl font-bold text-white">
          <Film />
          Movie Survey
        </div>
      </header>

      {!submited ? (
        <>
          {/* Form Section */}
          <section className="flex flex-col p-[24px] w-[446px] bg-white border shadow-2xl">
            <form id="movie-form" onSubmit={handleSubmit}>
              {/* Username */}
              <div className="flex flex-col items-start gap-2 w-[398px]">
                <label>
                  <p>
                    ชื่อ <span className="text-red-400">*</span>
                  </p>
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="กรุณากรอกชื่อของคุณ"
                  className={`w-full px-[12px] py-[8px] border rounded-sm ${
                    errorMessage.username ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errorMessage.username && (
                  <p className="text-[14px] text-red-500">
                    {errorMessage.username}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col items-start gap-2 mt-[24px] w-[398px]">
                <label>
                  <p>
                    อีเมล <span className="text-red-400">*</span>
                  </p>
                </label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className={`w-full px-[12px] py-[8px] border rounded-sm ${
                    errorMessage.email ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errorMessage.email && (
                  <p className="text-[14px] text-red-500">
                    {errorMessage.email}
                  </p>
                )}
              </div>

              {/* Movie Selection */}
              <div className="flex flex-col items-start gap-2 mt-[24px] w-[398px] text-[16px]">
                <label>
                  <p>
                    เลือกหนังที่คุณชอบ <span className="text-red-400">*</span>
                  </p>
                </label>

                <div
                  className={`flex flex-col gap-2 p-2 w-full rounded-sm ${
                    errorMessage.checkedMovie ? "border border-red-500" : ""
                  }`}
                >
                  {movies.map((movie) => (
                    <label
                      key={movie.title}
                      className="
                          flex items-center gap-2
                          p-3 w-full
                         hover:bg-gray-200 hover:rounded-sm hover:cursor-pointer
                      "
                    >
                      <input
                        type="radio"
                        name="movie"
                        value={movie.title}
                        checked={checkedMovie === movie.title}
                        onChange={() => setCheckedMovies(movie.title)}
                      />

                      <div className="flex flex-col items-start gap-1">
                        <h3>
                          {movie.title} ({movie.year})
                        </h3>
                        <p className="text-gray-500">
                          Director: {movie.director}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>

                {errorMessage.checkedMovie && (
                  <p className="text-[14px] text-red-500">
                    {errorMessage.checkedMovie}
                  </p>
                )}
              </div>

              {/* Comment */}
              <div className="flex flex-col items-start mt-[24px] text-[16px]">
                <label>ความคิดเห็นเกี่ยวกับหนัง</label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
                  className={`mt-[8px] px-[12px] py-[8px] w-full h-[98px] border rounded-sm text-[16px] ${
                    errorMessage.comment ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errorMessage.comment && (
                  <p className="mt-[8px] text-[14px] text-red-500">
                    {errorMessage.comment}
                  </p>
                )}
              </div>
            </form>
          </section>

          {/* Footer Actions */}
          <footer className="flex flex-row justify-between px-[24px] pt-[16px] pb-[24px] w-[446px] bg-white border border-t-0 rounded-b-lg shadow-2xl">
            <button
              type="button"
              onClick={handleReset}
              className="flex flex-row items-center gap-2 px-[16px] py-[8px] text-[14px] bg-white border rounded-sm hover:cursor-pointer hover:bg-gray-100 active:bg-white"
            >
              <RefreshCw />
              รีเซ็ต
            </button>

            <button
              type="submit"
              form="movie-form"
              className="flex flex-row items-center gap-2 px-[16px] py-[8px] text-[14px] text-white border rounded-sm bg-linear-to-r from-purple-700 to-indigo-600 hover:cursor-pointer hover:opacity-90 active:opacity-100"
            >
              <Send />
              ส่งแบบสำรวจ
            </button>
          </footer>
        </>
      ) : (
        <section className="flex flex-col p-[24px] w-full bg-white border rounded-b-sm shadow-2xl">
          <div className="flex flex-col p-[16px] w-full rounded-lg bg-[#F0FDF4]">
            <div className="flex flex-row gap-2 mb-[16px] text-[18px] text-green-800">
              <span>✅</span>
              ส่งแบบสำรวจสำเร็จ!
            </div>

            <div className="flex flex-col gap-2 text-[16px] text-gray-500">
              <div className="flex flex-row justify-between">
                <p className="w-[118px]">ชื่อ :</p>
                <p className="w-[241px]">{username}</p>
              </div>
              <div className="flex flex-row justify-between">
                <p className="w-[118px]">อีเมล :</p>
                <p className="w-[241px]">{email}</p>
              </div>
              <div className="flex flex-row justify-between">
                <p className="w-[118px]">หนังที่เลือก :</p>
                <p className="w-[241px] text-purple-600">{checkedMovie}</p>
              </div>

              <div className="flex flex-col items-start mt-[16px]">
                <p className="mb-[8px]">ความคิดเห็น:</p>
                <p className="p-[12px] w-full bg-[#F9FAFB] text-black">
                  {comment}
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="flex flex-row justify-center items-center gap-2 mt-[24px] px-[16px] py-[8px] text-[14px] text-white bg-black rounded-lg hover:cursor-pointer hover:bg-gray-800 active:bg-black"
          >
            <RefreshCw />
            ทำแบบสำรวจใหม่
          </button>
        </section>
      )}
    </>
  );
}

export default App;
