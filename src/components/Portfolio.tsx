import { WebAppItems } from "@/data/PortfolioDB";
import Image from "next/image";

function Portfolio() {
  return (
    <div className="bg-gray-300">
      <div className="container mx-auto px-3 py-10">
        <h2>Portfolio</h2>

        {WebAppItems.map((item) => (
          <div key={item.id} className="border p-4 rounded-lg shadow">
            <div className="relative w-full h-48 mb-4">
              <Image
                src={item.image}
                alt={item.title}
                fill
                loading="eager"
                className="object-cover rounded"
              />
            </div>
            <h3 className="text-xl font-bold uppercase">{item.title}</h3>
            <p className="text-gray-600 my-2">{item.description}</p>
            <div className="flex gap-4 mt-4">
              <a
                href={item.liveUrl}
                target="_blank"
                className="text-blue-500 hover:underline"
              >
                Live Demo
              </a>
              <a
                href={item.gitUrl}
                target="_blank"
                className="text-gray-700 hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;
