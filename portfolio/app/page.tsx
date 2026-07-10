export default function Page() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <section className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
          AI Generalist Portfolio
        </p>

        <h1 className="mt-6 text-5xl font-bold">Anju Philip</h1>

        <p className="mt-6 max-w-3xl text-xl text-slate-300">
          Psychiatric Social Worker • Child Protection Professional • Education
          Capacity Building Facilitator • AI Generalist Learner
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {["Social Work", "Child Protection", "AI in Education"].map((item) => (
            <div key={item} className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-semibold text-cyan-300">{item}</h2>
              <p className="mt-3 text-slate-400">
                Professional experience in training, counselling, education, and
                digital transformation for social impact.
              </p>
            </div>
          ))}
        </div>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">About Me</h2>
          <p className="mt-4 text-slate-300">
            I am a social work professional with 12+ years of experience in
            mental health, child protection, community development, counselling,
            and education. I am now building AI-powered tools and learning
            systems as part of my AI Generalist journey.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">Projects</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li>• AI-Enhanced CLIL English Classroom</li>
            <li>• Teacher Master Classes in Uzbekistan</li>
            <li>• Mental Health Awareness Programmes</li>
            <li>• Child Protection and GBV Prevention Work</li>
            <li>• AI Generalist Portfolio Website</li>
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">Contact</h2>
          <p className="mt-4 text-cyan-300">
            Add your email, LinkedIn, and GitHub links here.
          </p>
        </section>
      </section>
    </main>
  );
}