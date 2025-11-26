"use client";

import PDF from "@/components/PDF";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function BillPage() {
  const searchParams = useSearchParams();
  const pdfUrl = searchParams.get("id");
  const router = useRouter();
  console.log(pdfUrl, "url");

  return (
    <div className="w-full h-full max-w-7xl mx-auto mt-7">
      <div className="flex justify-between mb-5">
        <p className="text-xl">Bill Invoice</p>
        <Button
          onClick={() => router.push("/tenant/invoice")}
          className={
            "rounded-md bg-cyan-400 hover:bg-cyan-500 hover:cursor-pointer"
          }
        >
          Back
        </Button>
      </div>
      {pdfUrl ? <PDF pdfUrl={pdfUrl} /> : <p>No PDF selected</p>}
    </div>
  );
}
