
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
  const [outputLanguage, setOutputLanguage] = useState('English')
  const uiText = {
  English: {
    analysisResults: "Analysis Results",
    projectAnalysis: "Your Project Analysis",
    analysisComplete: "Analysis Complete",
    detectedType: "Detected Project Type",
    confirmed: "Confirmed Requirements",
    unclear: "Unclear Requirements",
    missing: "Missing Requirements",
    conflicts: "Requirement Conflicts",
    clarificationQuestions: "Clarification Questions",
    structuredBrief: "Structured Project Brief",
    generatedDocument: "GENERATED PROJECT DOCUMENT",
    downloadBrief: "Download Project Brief",
projectTitle: "Project Title",
projectObjective: "Project Objective",
targetAudience: "Target Audience",
budget: "Budget",
deliveryTimeline: "Delivery Timeline",
designPreferences: "Design Preferences",
confirmedScope: "Confirmed Project Scope",
suggestedDeliverables: "Suggested Deliverables",
    requestSuccess: "Request analysed successfully!",
    noConfirmed: "No confirmed requirements identified yet.",
noUnclear: "No unclear requirements identified.",
noMissing: "No missing requirements identified.",
notIdentified: "Not identified"
  },
  Hindi: {
    analysisResults: "विश्लेषण परिणाम",
    projectAnalysis: "आपका प्रोजेक्ट विश्लेषण",
    analysisComplete: "विश्लेषण पूरा हुआ",
    detectedType: "पहचाना गया प्रोजेक्ट प्रकार",
    confirmed: "पुष्ट आवश्यकताएँ",
    unclear: "अस्पष्ट आवश्यकताएँ",
    missing: "अनुपलब्ध आवश्यकताएँ",
    conflicts: "आवश्यकताओं में विरोधाभास",
    clarificationQuestions: "स्पष्टीकरण संबंधी प्रश्न",
    structuredBrief: "संरचित प्रोजेक्ट विवरण",
    generatedDocument: "जनरेट किया गया प्रोजेक्ट दस्तावेज़",
downloadBrief: "प्रोजेक्ट विवरण डाउनलोड करें",
projectTitle: "प्रोजेक्ट का शीर्षक",
projectObjective: "प्रोजेक्ट का उद्देश्य",
targetAudience: "लक्षित दर्शक",
budget: "बजट",
deliveryTimeline: "डिलीवरी समयसीमा",
designPreferences: "डिज़ाइन प्राथमिकताएँ",
confirmedScope: "पुष्ट प्रोजेक्ट का दायरा",
suggestedDeliverables: "सुझाए गए डिलीवरेबल्स",
    requestSuccess: "अनुरोध का सफलतापूर्वक विश्लेषण किया गया!",
noConfirmed: "अभी तक कोई पुष्ट आवश्यकता नहीं मिली।",
noUnclear: "अभी तक कोई अस्पष्ट आवश्यकता नहीं मिली।",
noMissing: "अभी तक कोई अनुपलब्ध आवश्यकता नहीं मिली।",
notIdentified: "पहचान नहीं हुई" 
  },
  Odia: {
    analysisResults: "ବିଶ୍ଳେଷଣ ଫଳାଫଳ",
    projectAnalysis: "ଆପଣଙ୍କ ପ୍ରୋଜେକ୍ଟ ବିଶ୍ଳେଷଣ",
    analysisComplete: "ବିଶ୍ଳେଷଣ ସମ୍ପୂର୍ଣ୍ଣ",
    detectedType: "ଚିହ୍ନଟ ହୋଇଥିବା ପ୍ରୋଜେକ୍ଟ ପ୍ରକାର",
    confirmed: "ନିଶ୍ଚିତ ଆବଶ୍ୟକତା",
    unclear: "ଅସ୍ପଷ୍ଟ ଆବଶ୍ୟକତା",
    missing: "ଅନୁପସ୍ଥିତ ଆବଶ୍ୟକତା",
    conflicts: "ଆବଶ୍ୟକତା ମଧ୍ୟରେ ବିରୋଧ",
    clarificationQuestions: "ସ୍ପଷ୍ଟୀକରଣ ପ୍ରଶ୍ନ",
    structuredBrief: "ସଂରଚିତ ପ୍ରୋଜେକ୍ଟ ବିବରଣୀ",
    generatedDocument: "ତିଆରି ହୋଇଥିବା ପ୍ରୋଜେକ୍ଟ ଡକ୍ୟୁମେଣ୍ଟ",
downloadBrief: "ପ୍ରୋଜେକ୍ଟ ବିବରଣୀ ଡାଉନଲୋଡ୍ କରନ୍ତୁ",
projectTitle: "ପ୍ରୋଜେକ୍ଟ ଶୀର୍ଷକ",
projectObjective: "ପ୍ରୋଜେକ୍ଟର ଉଦ୍ଦେଶ୍ୟ",
targetAudience: "ଲକ୍ଷ୍ୟ ଦର୍ଶକ",
budget: "ବଜେଟ୍",
deliveryTimeline: "କାର୍ଯ୍ୟ ସମାପ୍ତି ସମୟସୀମା",
designPreferences: "ଡିଜାଇନ୍ ପସନ୍ଦ",
confirmedScope: "ନିଶ୍ଚିତ ପ୍ରୋଜେକ୍ଟର ପରିସର",
suggestedDeliverables: "ପ୍ରସ୍ତାବିତ କାର୍ଯ୍ୟଫଳ",
    requestSuccess: "ଅନୁରୋଧ ସଫଳତାର ସହିତ ବିଶ୍ଳେଷଣ କରାଗଲା!",
noConfirmed: "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ନିଶ୍ଚିତ ଆବଶ୍ୟକତା ଚିହ୍ନଟ ହୋଇନାହିଁ।",
noUnclear: "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଅସ୍ପଷ୍ଟ ଆବଶ୍ୟକତା ଚିହ୍ନଟ ହୋଇନାହିଁ।",
noMissing: "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଅନୁପସ୍ଥିତ ଆବଶ୍ୟକତା ଚିହ୍ନଟ ହୋଇନାହିଁ।",
notIdentified: "ଚିହ୍ନଟ ହୋଇନାହିଁ"
  },
  Bengali: {
    analysisResults: "বিশ্লেষণের ফলাফল",
    projectAnalysis: "আপনার প্রকল্পের বিশ্লেষণ",
    analysisComplete: "বিশ্লেষণ সম্পূর্ণ",
    detectedType: "শনাক্ত করা প্রকল্পের ধরন",
    confirmed: "নিশ্চিত প্রয়োজনীয়তা",
    unclear: "অস্পষ্ট প্রয়োজনীয়তা",
    missing: "অনুপস্থিত প্রয়োজনীয়তা",
    conflicts: "প্রয়োজনীয়তার মধ্যে বিরোধ",
    clarificationQuestions: "স্পষ্টীকরণের প্রশ্ন",
    structuredBrief: "সুসংগঠিত প্রকল্পের বিবরণ",
     generatedDocument: "তৈরি করা প্রকল্পের নথি",
downloadBrief: "প্রকল্পের বিবরণ ডাউনলোড করুন",
projectTitle: "প্রকল্পের শিরোনাম",
projectObjective: "প্রকল্পের উদ্দেশ্য",
targetAudience: "লক্ষ্য দর্শক",
budget: "বাজেট",
deliveryTimeline: "সময়সীমা",
designPreferences: "ডিজাইনের পছন্দ",
confirmedScope: "নিশ্চিত প্রকল্পের পরিধি",
suggestedDeliverables: "প্রস্তাবিত কাজের ফলাফল",
    requestSuccess: "অনুরোধটি সফলভাবে বিশ্লেষণ করা হয়েছে!",
noConfirmed: "এখনও কোনো নিশ্চিত প্রয়োজনীয়তা শনাক্ত করা যায়নি।",
noUnclear: "এখনও কোনো অস্পষ্ট প্রয়োজনীয়তা শনাক্ত করা যায়নি।",
noMissing: "এখনও কোনো অনুপস্থিত প্রয়োজনীয়তা শনাক্ত করা যায়নি।",
notIdentified: "শনাক্ত করা যায়নি"
  },
  Spanish: {
    analysisResults: "Resultados del análisis",
    projectAnalysis: "Análisis de tu proyecto",
    analysisComplete: "Análisis completado",
    detectedType: "Tipo de proyecto detectado",
    confirmed: "Requisitos confirmados",
    unclear: "Requisitos poco claros",
    missing: "Requisitos faltantes",
    conflicts: "Conflictos de requisitos",
    clarificationQuestions: "Preguntas de aclaración",
    structuredBrief: "Resumen estructurado del proyecto",
generatedDocument: "DOCUMENTO DEL PROYECTO GENERADO",
downloadBrief: "Descargar resumen del proyecto",
projectTitle: "Título del proyecto",
projectObjective: "Objetivo del proyecto",
targetAudience: "Público objetivo",
budget: "Presupuesto",
deliveryTimeline: "Plazo de entrega",
designPreferences: "Preferencias de diseño",
confirmedScope: "Alcance confirmado del proyecto",
suggestedDeliverables: "Entregables sugeridos",
    requestSuccess: "¡Solicitud analizada correctamente!",
noConfirmed: "Aún no se han identificado requisitos confirmados.",
noUnclear: "Aún no se han identificado requisitos poco claros.",
noMissing: "Aún no se han identificado requisitos faltantes.",
notIdentified: "No identificado"
  }
}

const labels = uiText[outputLanguage] || uiText.English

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
        body: JSON.stringify({
          request,
          output_language: outputLanguage,
       }),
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
                            {/* Output Language Selector */}
              <div className="mt-6">
                <label
                  htmlFor="output-language"
                  className="block font-bold text-slate-800"
                >
                  Select Output Language
                </label>

                <select
                  id="output-language"
                  value={outputLanguage}
                  onChange={(e) => {
                    setOutputLanguage(e.target.value)
                    setAnalysis(null)
                    setError('')
                  }}
                  className="mt-3 w-full rounded-xl border border-slate-300 bg-slate-50 p-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                >
                  <option value="English">English</option>
                  <option value="Hindi">हिन्दी (Hindi)</option>
                  <option value="Odia">ଓଡ଼ିଆ (Odia)</option>
                  <option value="Bengali">বাংলা (Bengali)</option>
                  <option value="Spanish">Español (Spanish)</option>
                </select>
              </div>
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
  {labels.analysisResults}
</p>

<h3 className="mt-2 text-2xl font-extrabold md:text-3xl">
  {labels.projectAnalysis}
</h3>
                    </div>

                    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
                      {labels.analysisComplete}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-slate-600">
                    {labels.requestSuccess}
                  </p>

                  <div className="mt-6 rounded-2xl bg-blue-700 p-6 text-white">
  <p className="text-sm font-medium text-blue-100">
    {labels.detectedType}
  </p>
  <h4 className="mt-2 text-2xl font-extrabold">
    {analysis.project_type || labels.notIdentified}
  </h4>
</div>

                  <div className="mt-7 grid gap-5 md:grid-cols-3">
                    <ResultCard
                      title={labels.confirmed}
                      items={analysis.confirmed_requirements}
                      color="green"
                      emptyText={labels.noConfirmed}
                    />

                    <ResultCard
                      title={labels.unclear}
                      items={analysis.unclear_requirements}
                      color="amber"
                      emptyText={labels.noUnclear}
                    />

                    <ResultCard
                      title={labels.missing}
                      items={analysis.missing_requirements}
                      color="red"
                      emptyText={labels.noMissing}
                    />
                  </div>

                  {analysis.conflicts?.length > 0 && (
                    <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6">
                      <h4 className="text-lg font-bold text-red-800">
                        {labels.conflicts}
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
  {labels.clarificationQuestions}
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
  {labels.generatedDocument}
</p>
                      <h4 className="mt-2 text-2xl font-extrabold">
  {labels.structuredBrief}
</h4>
                      <button
  onClick={downloadProjectBrief}
  className="mt-5 rounded-xl bg-cyan-500 px-6 py-3 font-bold text-white transition hover:bg-cyan-600"
>
  {labels.downloadBrief}
</button>
                    </div>

                    <div className="space-y-6 p-6 md:p-8">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          {labels.projectTitle}
                        </p>
                        <p className="mt-2 text-lg font-bold">
                          {brief?.project_title || 'To be confirmed'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          {labels.projectObjective}
                        </p>
                        <p className="mt-2 leading-7 text-slate-700">
                          {brief?.objective || 'To be confirmed'}
                        </p>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="rounded-xl bg-slate-50 p-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            {labels.targetAudience}
                          </p>
                          <p className="mt-2 font-semibold text-slate-800">
                            {brief?.target_audience || 'To be confirmed'}
                          </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            {labels.budget}
                          </p>
                          <p className="mt-2 font-semibold text-slate-800">
                            {brief?.budget || 'To be confirmed'}
                          </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            {labels.deliveryTimeline}
                          </p>
                          <p className="mt-2 font-semibold text-slate-800">
                            {brief?.delivery_timeline || 'To be confirmed'}
                          </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            {labels.designPreferences}
                          </p>
                          <p className="mt-2 font-semibold text-slate-800">
                            {brief?.design_preferences || 'To be confirmed'}
                          </p>
                        </div>
                      </div>

                      <div>
                        <h5 className="font-bold">{labels.confirmedScope}</h5>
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
                        <h5 className="font-bold">{labels.suggestedDeliverables}</h5>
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
