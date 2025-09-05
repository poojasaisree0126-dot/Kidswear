export default function ContactPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-pink-600 mb-8">📞 Contact Us</h1>
      <p className="text-gray-700 mb-6">
        Have questions about sizes, shipping, or returns? We’d love to help!
      </p>

      <form className="space-y-4 bg-white shadow-md rounded-xl p-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded-md px-4 py-2"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded-md px-4 py-2"
          required
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full border rounded-md px-4 py-2"
          required
        ></textarea>
        <button
          type="submit"
          className="w-full bg-purple-600 text-white font-semibold rounded-md py-2 hover:bg-purple-700 transition"
        >
          Send Message
        </button>
      </form>
    </main>
  );
}
