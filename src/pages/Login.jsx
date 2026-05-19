function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-cyan-400">

      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-[400px] border border-white/30">

        <h1 className="text-4xl font-bold text-white text-center mb-8">
          MediCare AI
        </h1>

        <form className="space-y-5">

          <div>
            <label className="text-white block mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg outline-none bg-white/80"
            />
          </div>

          <div>
            <label className="text-white block mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-lg outline-none bg-white/80"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-white text-blue-600 font-bold py-3 rounded-lg hover:bg-gray-100 transition"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;