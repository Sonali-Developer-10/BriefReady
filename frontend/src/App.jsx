
import { useState } from 'react'

function ResultCard({ title, items, color, emptyText }) {
  const styles = {
    green: 'border-green-200 bg-green-50 text-green-800',
    amber: 'border-amber-200 bg-amber-50 text-amber-800',
    red: 'border-red-200 bg-red-50 text-red-800',
  }

  return (
    <div className={`rounded-2xl border p-6 ${styles[color]}`}>
      <h4 className="text-lg font-bold">{title}</h4>

      {items?.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {items.map((item, index) => (
            <li key={index} className="flex gap-2 text-sm leading-6 text-slate-700">
              <span className="font-bold">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-slate-600">{emptyText}</p>
      )}
    </div>
  )
}

function App() {
  const [request, setRequest] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!request.trim()) {
      setError('Please enter a client request first.')
      return
    }

    setLoading(true)
    setError('')
    setAnalysis(null)

    try {
      const response = await fetch('https://briefready-backend-j1ua.onrender.com/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ request }),
      })

      if (!response.ok) {
        throw new Error('Unable to analyse the request. Please try again.')
      }

      const result = await response.json()
      setAnalysis(result)
    } catch (err) {
      setError(
        err.message || 'Something went wrong. Please check your backend server.'
      )
    } finally {
      setLoading(false)
    }
  }

  const brief = analysis?.project_brief

const downloadProjectBrief = () => {
  if (!brief) return

  const formatList = (items) =>
    items?.length ? items.map(item => `- ${item}`).join("\n") : "None"

  const content = `
BRIEFREADY - STRUCTURED PROJECT BRIEF

PROJECT TITLE
${brief.project_title || "To be confirmed"}

PROJECT TYPE
${brief.project_type || "To be confirmed"}

OBJECTIVE
${brief.objective || "To be confirmed"}

TARGET AUDIENCE
${brief.target_audience || "To be confirmed"}

USER ROLES
${formatList(brief.user_roles)}

BUDGET
${brief.budget || "To be confirmed"}

DELIVERY TIMELINE
${brief.delivery_timeline || "To be confirmed"}

DESIGN PREFERENCES
${brief.design_preferences || "To be confirmed"}

CONFIRMED PROJECT SCOPE
${formatList(brief.confirmed_scope)}

OPEN REQUIREMENTS
${formatList(brief.open_requirements)}

MISSING INFORMATION
${formatList(brief.missing_information)}

CONFLICTS
${formatList(brief.conflicts)}

CLARIFICATION QUESTIONS
${formatList(analysis.clarification_questions)}

SUGGESTED DELIVERABLES
${formatList(brief.deliverables)}

ORIGINAL CLIENT REQUEST
${analysis.original_request || "Not available"}
`

  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8"
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")

  link.href = url
  link.download = "BriefReady_Project_Brief.txt"

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}


  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Navigation */}
      <nav className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="text-2xl font-extrabold tracking-tight text-blue-700">
            BriefReady<span className="text-cyan-500">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a href="#home" className="hover:text-blue-700">Home</a>
            <a href="#features" className="hover:text-blue-700">Features</a>
            <a href="#how-it-works" className="hover:text-blue-700">How It Works</a>
          </div>

          <a
            href="#workspace"
            className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
          >
            Get Started
          </a>
        </div>
      </nav>

      <main id="home">

        {/* Hero */}
        <section className="overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-5 py-20 md:py-28">
          <div className="mx-auto max-w-5xl text-center">
            <div className="inline-flex rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-semibold text-blue-700 shadow-sm">
              Smarter Requirements. Clearer Projects.
            </div>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Turn Unclear Client Requests Into
              <span className="text-blue-700"> Clear Project Briefs.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              Transform unstructured client messages into organized
              requirements, clarification questions and structured
              project briefs with BriefReady.
            </p>

            <a
              href="#workspace"
              className="mt-9 inline-flex rounded-xl bg-blue-700 px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-800"
            >
              Create Your Project Brief →
            </a>

            <p className="mt-5 text-sm text-slate-500">
              From initial request to organized project understanding.
            </p>
          </div>
        </section>

        {/* Workspace */}
        <section id="workspace" className="scroll-mt-24 px-5 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">

            <div className="mb-8 text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-cyan-600">
                Project Workspace
              </p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Start With a Client Request
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Enter the original client message. BriefReady will organize
                the information and highlight areas that need clarification.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 md:p-10">

              <div className="flex items-center justify-between gap-3">
                <label htmlFor="client-request" className="font-bold text-slate-800">
                  Client Request
                </label>
                <span className="text-xs text-slate-400">
                  {request.length} characters
                </span>
              </div>

              <textarea
                id="client-request"
                value={request}
                onChange={(e) => {
                  setRequest(e.target.value)
                  setAnalysis(null)
                  setError('')
                }}
                placeholder="Example: I need a modern business website with customer login, registration, a homepage and contact facilities..."
                className="mt-4 min-h-48 w-full resize-y rounded-2xl border border-slate-300 bg-slate-50 p-5 leading-7 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />

              <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-sm text-slate-500">
                  Provide as much original project information as possible.
                </p>

                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="rounded-xl bg-blue-700 px-7 py-3.5 font-bold text-white shadow-md transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? 'Analyzing Request...' : 'Analyze Request →'}
                </button>
              </div>

              {loading && (
                <div className="mt-6 rounded-xl bg-blue-50 p-4 text-sm font-medium text-blue-700">
                  Please wait while BriefReady processes your request...
                </div>
              )}

              {error && (
                <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
                  <h4 className="font-bold">Something went wrong</h4>
                  <p className="mt-2 text-sm">{error}</p>
                </div>
              )}

              {/* Analysis Results */}
              {analysis && (
                <div className="mt-10 border-t border-slate-200 pt-9">

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-wider text-green-700">
                        Analysis Results
                      </p>
                      <h3 className="mt-2 text-2xl font-extrabold md:text-3xl">
                        Your Project Analysis
                      </h3>
                    </div>

                    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
                      Analysis Complete
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-slate-600">
                    {analysis.message}
                  </p>

                  <div className="mt-6 rounded-2xl bg-blue-700 p-6 text-white">
                    <p className="text-sm font-medium text-blue-100">
                      Detected Project Type
                    </p>
                    <h4 className="mt-2 text-2xl font-extrabold">
                      {analysis.project_type || 'Not identified'}
                    </h4>
                  </div>

                  <div className="mt-7 grid gap-5 md:grid-cols-3">
                    <ResultCard
                      title="Confirmed Requirements"
                      items={analysis.confirmed_requirements}
                      color="green"
                      emptyText="No confirmed requirements identified yet."
                    />

                    <ResultCard
                      title="Unclear Requirements"
                      items={analysis.unclear_requirements}
                      color="amber"
                      emptyText="No unclear requirements identified."
                    />

                    <ResultCard
                      title="Missing Requirements"
                      items={analysis.missing_requirements}
                      color="red"
                      emptyText="No missing requirements identified."
                    />
                  </div>

                  {analysis.conflicts?.length > 0 && (
                    <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6">
                      <h4 className="text-lg font-bold text-red-800">
                        Requirement Conflicts
                      </h4>
                      <ul className="mt-4 space-y-3 text-sm text-red-800">
                        {analysis.conflicts.map((item, index) => (
                          <li key={index}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-6">
                    <h4 className="text-lg font-bold text-blue-900">
                      Clarification Questions
                    </h4>
                    {analysis.clarification_questions?.length > 0 ? (
                      <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-700">
                        {analysis.clarification_questions.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ol>
                    ) : (
                      <p className="mt-3 text-sm text-slate-600">
                        No clarification questions generated.
                      </p>
                    )}
                  </div>

                  {/* Structured Brief */}
                  <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 bg-slate-900 p-6 text-white">
                      <p className="text-sm font-semibold text-blue-200">
                        GENERATED PROJECT DOCUMENT
                      </p>
                      <h4 className="mt-2 text-2xl font-extrabold">
                        Structured Project Brief
                      </h4>
                      <button
  onClick={downloadProjectBrief}
  className="mt-5 rounded-xl bg-cyan-500 px-6 py-3 font-bold text-white transition hover:bg-cyan-600"
>
  Download Project Brief
</button>
                    </div>

                    <div className="space-y-6 p-6 md:p-8">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          Project Title
                        </p>
                        <p className="mt-2 text-lg font-bold">
                          {brief?.project_title || 'To be confirmed'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          Project Objective
                        </p>
                        <p className="mt-2 leading-7 text-slate-700">
                          {brief?.objective || 'To be confirmed'}
                        </p>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="rounded-xl bg-slate-50 p-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Target Audience
                          </p>
                          <p className="mt-2 font-semibold text-slate-800">
                            {brief?.target_audience || 'To be confirmed'}
                          </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Budget
                          </p>
                          <p className="mt-2 font-semibold text-slate-800">
                            {brief?.budget || 'To be confirmed'}
                          </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Delivery Timeline
                          </p>
                          <p className="mt-2 font-semibold text-slate-800">
                            {brief?.delivery_timeline || 'To be confirmed'}
                          </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Design Preferences
                          </p>
                          <p className="mt-2 font-semibold text-slate-800">
                            {brief?.design_preferences || 'To be confirmed'}
                          </p>
                        </div>
                      </div>

                      <div>
                        <h5 className="font-bold">Confirmed Project Scope</h5>
                        {brief?.confirmed_scope?.length > 0 ? (
                          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                            {brief.confirmed_scope.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-2 text-sm text-slate-500">
                            Scope needs further clarification.
                          </p>
                        )}
                      </div>

                      <div>
                        <h5 className="font-bold">Suggested Deliverables</h5>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                          {brief?.deliverables?.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-white px-5 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="font-bold uppercase tracking-widest text-cyan-600">
                Our Features
              </p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Everything Starts With Clarity
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Understand project requirements before development begins.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: '📋',
                  title: 'Requirement Extraction',
                  description: 'Organize important information from unstructured client requests.',
                },
                {
                  icon: '🔍',
                  title: 'Ambiguity Detection',
                  description: 'Identify unclear, missing and conflicting project information.',
                },
                {
                  icon: '📄',
                  title: 'Structured Project Brief',
                  description: 'Present project information in an organized brief.',
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="text-4xl">{feature.icon}</div>
                  <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow */}
        <section id="how-it-works" className="bg-slate-900 px-5 py-20 text-white">
          <div className="mx-auto max-w-6xl text-center">
            <p className="font-bold uppercase tracking-widest text-cyan-300">
              Simple Workflow
            </p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              How BriefReady Works
            </h2>

            <div className="mt-12 grid gap-9 sm:grid-cols-2 md:grid-cols-4">
              {[
                'Enter Client Request',
                'Analyze Requirements',
                'Generate Questions',
                'Create Project Brief',
              ].map((step, index) => (
                <div key={step}>
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-extrabold">
                    {index + 1}
                  </div>
                  <p className="mt-4 font-semibold">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-8 text-center">
        <p className="text-xl font-extrabold text-blue-700">
          BriefReady<span className="text-cyan-500">.</span>
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Turning unclear requests into clear project briefs.
        </p>
        <p className="mt-4 text-xs text-slate-400">
          © 2026 BriefReady. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
