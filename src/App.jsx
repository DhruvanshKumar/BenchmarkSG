import React, { useState } from "react";
import "./styles/animations.css";

import { computeResult } from "./utils/calc";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import ModeSelect from "./components/ModeSelect";
import ProductSelect from "./components/ProductSelect";
import InputForm from "./components/InputForm";
import Scanning from "./components/Scanning";
import Reveal from "./components/Reveal";
import Negotiator from "./components/Negotiator";
import Confirmed from "./components/Confirmed";

export default function App() {
  const [step, setStep] = useState("hero"); // hero -> mode -> product -> input -> scanning -> reveal -> negotiator -> confirmed
  const [mode, setMode] = useState(null); // 'business' | 'individual'
  const [productKey, setProductKey] = useState(null);
  const [form, setForm] = useState({});
  const [result, setResult] = useState(null);
  const [email, setEmail] = useState("");
  const [copyState, setCopyState] = useState("idle");
  const [reportState, setReportState] = useState("idle");

  function goHome() {
    setStep("hero");
    setMode(null);
    setProductKey(null);
    setForm({});
    setResult(null);
    setEmail("");
    setCopyState("idle");
    setReportState("idle");
  }

  function pickMode(m) {
    setMode(m);
    setProductKey(null);
    setForm({});
    setStep("product");
  }

  function pickProduct(key) {
    setProductKey(key);
    setForm({});
    setStep("input");
  }

  function runDiagnostic() {
    setStep("scanning");
    setTimeout(() => {
      setResult(computeResult(mode, productKey, form));
      setStep("reveal");
    }, 1600);
  }

  return (
    <div className="min-h-screen w-full bg-[#08080B] text-neutral-100 font-sans relative overflow-hidden">
      {/* Ambient CRED-style gradient mesh */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.35]"
        style={{
          background:
            "radial-gradient(600px circle at 85% -5%, rgba(242,197,101,0.25), transparent 60%), radial-gradient(500px circle at 0% 40%, rgba(52,211,153,0.16), transparent 60%)",
        }}
      />

      <div className="relative">
        <Header onGoHome={goHome} step={step} />

        <main className="max-w-5xl mx-auto px-5 md:px-8">
          {step === "hero" && <Hero onStart={() => setStep("mode")} />}

          {step === "mode" && <ModeSelect onPick={pickMode} />}

          {step === "product" && (
            <ProductSelect mode={mode} onPick={pickProduct} onBack={() => setStep("mode")} />
          )}

          {step === "input" && (
            <InputForm
              mode={mode}
              productKey={productKey}
              form={form}
              setForm={setForm}
              onBack={() => setStep("product")}
              onSubmit={runDiagnostic}
            />
          )}

          {step === "scanning" && <Scanning />}

          {step === "reveal" && (
            <Reveal
              result={result}
              onNegotiate={() => setStep("negotiator")}
              copyState={copyState}
              setCopyState={setCopyState}
              reportState={reportState}
              setReportState={setReportState}
            />
          )}

          {step === "negotiator" && (
            <Negotiator
              result={result}
              email={email}
              setEmail={setEmail}
              onBack={() => setStep("reveal")}
              onActivate={() => setStep("confirmed")}
            />
          )}

          {step === "confirmed" && <Confirmed email={email} onGoHome={goHome} />}
        </main>

        <Footer />
      </div>
    </div>
  );
}
