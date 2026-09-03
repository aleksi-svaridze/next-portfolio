import { sendEmail } from "@/actions/sendEmail";

export default function ContactPage() {
  return (
    <main className="py-20">
      <div className="container mx-auto">
        <h1 className="text-center">Contact page</h1>

        <form
          className="mt-10 w-1/2 mx-auto"
          action={async (formData) => {
            await sendEmail(formData);
          }}
        >
          <div className="flex flex-col mb-10">
            <label htmlFor="name" className="mb-3 text-xs">
              Your Name
            </label>
            <input
              name="name"
              type="text"
              id="name"
              placeholder="Enter your name here"
              className="py-3 px-2 bg-gray-200"
            />
          </div>

          <div className="flex flex-col mb-10">
            <label htmlFor="email" className="mb-3 text-xs">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your Email"
              className="py-3 px-2 bg-gray-200"
            />
          </div>

          <div className="flex flex-col mb-10">
            <label htmlFor="message" className="mb-3 text-xs">
              Your Text
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Enter your text"
              className="p-2 h-40 bg-gray-200"
            ></textarea>
          </div>

          <button
            type="submit"
            className="py-3 px-10 cursor-pointer hover:text-white hover:bg-gray-400 transition-all bg-gray-200 text-sm"
          >
            Send
          </button>
        </form>
      </div>
    </main>
  );
}
