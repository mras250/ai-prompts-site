export default function AIPromptsWebsite() {
  const prompts = [
    {
      title: 'Cinematic AI Prompt',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
      prompt:
        'Ultra realistic cinematic portrait, dramatic lighting, 8k, detailed skin, movie scene look, shallow depth of field'
    },
    {
      title: 'Anime Style Prompt',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
      prompt:
        'Anime boy standing in Tokyo street at night, neon lights, rain, detailed anime style, glowing reflections'
    },
    {
      title: 'Veo Video Prompt',
      image:
        'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
      prompt:
        'A futuristic sports car drifting through neon city streets at night, cinematic camera movement, realistic reflections, 4K video'
    }
  ];

  const copyPrompt = async (text) => {
    await navigator.clipboard.writeText(text);
    alert('Prompt copied!');
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold mb-4">AI Prompt Hub</h1>
          <p className="text-gray-400 text-lg">
            Viral AI prompts for images and videos
          </p>
        </div>

        <div className="mb-8">
          <input
            type="text"
            placeholder="Search prompts..."
            className="w-full p-4 rounded-2xl bg-zinc-900 border border-zinc-700 outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prompts.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-zinc-800"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-5">
                <h2 className="text-2xl font-bold mb-3">{item.title}</h2>

                <p className="text-gray-300 text-sm mb-5 line-clamp-4">
                  {item.prompt}
                </p>

                <div className="flex gap-3">
                  <button
                    onClick={() => copyPrompt(item.prompt)}
                    className="flex-1 bg-white text-black font-semibold py-3 rounded-2xl hover:scale-105 transition"
                  >
                    Copy Prompt
                  </button>

                  <button
                    onClick={() => window.open('https://chat.openai.com', '_blank')}
                    className="flex-1 bg-purple-600 py-3 rounded-2xl hover:scale-105 transition"
                  >
                    Generate
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-zinc-900 rounded-3xl p-10 text-center border border-zinc-800">
          <h2 className="text-3xl font-bold mb-3">Ads Area</h2>
          <p className="text-gray-400">
            Yahan future mein Google AdSense ads show hongi.
          </p>
        </div>

        <footer className="text-center mt-12 text-gray-500">
          © 2026 AI Prompt Hub
        </footer>
      </div>
    </div>
  );
}
