export default function CancelPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
      <div className="text-center">
        <div className="text-5xl mb-6">↩️</div>
        <h1 className="text-3xl font-bold mb-4">No worries</h1>
        <p className="text-gray-400 mb-8">Your checkout was cancelled. No charge was made.</p>
        <a
          href="/"
          className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-8 py-3 rounded-xl transition-all inline-block"
        >
          Back to home
        </a>
      </div>
    </div>
  );
}
