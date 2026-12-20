import { useState } from 'react';
import { Header } from './components/Header';
import { StatsCards } from './components/StatsCards';
import { ScanSection } from './components/ScanSection';
import { LoadingAnimation } from './components/LoadingAnimation';
import { ResultsCard } from './components/ResultsCard';
import { AIExplanation } from './components/AIExplanation';
import { StatsChart } from './components/StatsChart';
import { ChatSection } from './components/ChatSection';

interface ScanResult {
  url: string;
  riskScore: number;
  domainAge: string;
  isOnBlocklist: boolean;
  sslValid: boolean;
  suspiciousPatterns: string[];
  explanation: string;
}

export default function App() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [totalScanned, setTotalScanned] = useState(0);
  const [phishingDetected, setPhishingDetected] = useState(0);
  const [safeUrls, setSafeUrls] = useState(0);

  // 🔥 ADDED SAFETY CHECK: Ensures text is a string before parsing to prevent React crashes
  const parseExplanation = (text: any) => {
    if (!text || typeof text !== "string") {
      return {
        summary: "No explanation available",
        findings: [],
        recommendations: []
      };
    }

    const cleanText = text.replace(/\*\*/g, "");

    const summaryMatch = cleanText.match(/Summary:(.*?)(Findings:|Recommendation:|$)/s);
    const findingsMatch = cleanText.match(/Findings:(.*?)(Recommendation:|$)/s);
    const recommendationMatch = cleanText.match(/Recommendation:(.*)/s);

    return {
      summary: summaryMatch ? summaryMatch[1].trim() : cleanText.slice(0, 120),
      findings: findingsMatch
        ? findingsMatch[1]
            .split("-")
            .map((f) => f.trim())
            .filter((f) => f.length > 0)
        : [],
      recommendations: recommendationMatch
        ? [recommendationMatch[1].trim()]
        : []
    };
  };

  const handleScan = async (url: string) => {
    if (!url.trim()) return;

    setIsScanning(true);
    setScanResult(null);

    try {
      // 🔥 THE FIX: Changed 127.0.0.1 to localhost to prevent browser CORS blocking
      const res = await fetch("http://localhost:5000/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ url })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Scan failed");
      }

      const data = await res.json();

      const result: ScanResult = {
        url: data.final_url,
        riskScore: data.risk_score,
        // Optional tweak: Prevent it from saying "Unknown days"
        domainAge: data.domain_age_days === "Unknown" ? "Unknown" : `${data.domain_age_days} days`,
        isOnBlocklist: data.blocklisted,
        sslValid: data.final_url?.startsWith("https") || false,
        suspiciousPatterns: [],
        explanation: data.explanation || "No explanation provided"
      };

      setScanResult(result);
      setTotalScanned((prev) => prev + 1);

      if (data.risk_score >= 70) {
        setPhishingDetected((prev) => prev + 1);
      } else {
        setSafeUrls((prev) => prev + 1);
      }

    } catch (error: any) {
      console.error("Fetch Error:", error);

      setScanResult({
        url: url,
        riskScore: 0,
        domainAge: "Unknown",
        isOnBlocklist: false,
        sslValid: false,
        suspiciousPatterns: [],
        explanation: "⚠️ Failed to analyze this URL. Please try again."
      });

    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        
        <StatsCards
          totalScanned={totalScanned}
          phishingDetected={phishingDetected}
          safeUrls={safeUrls}
        />

        <ScanSection onScan={handleScan} isScanning={isScanning} />

        {isScanning && <LoadingAnimation />}

        {scanResult && !isScanning && (
          <>
            <ResultsCard result={scanResult} />

            <AIExplanation
              explanation={parseExplanation(scanResult.explanation)}
              riskLevel={
                scanResult.riskScore >= 70
                  ? "high"
                  : scanResult.riskScore >= 40
                  ? "medium"
                  : "low"
              }
            />
          </>
        )}

        {totalScanned > 0 && (
          <StatsChart
            safeUrls={safeUrls}
            phishingDetected={phishingDetected}
          />
        )}

      <div className="mt-12">
         <ChatSection scanResult={scanResult} />
      </div>

      </main>

      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
