import { type } from "@/components/site/type";

export function Disclaimer() {
  return (
    <section id="disclaimer" className="scroll-mt-24 bg-darkblue px-6 py-12 text-white">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-xl font-semibold text-white">Medical Disclaimer</h2>
        <p className={`mt-4 ${type.bodyOnDark}`}>
          The material and information provided is for informational purposes
          only. It is not intended as a practice of veterinary medicine or the
          provision of veterinary medical services. This information is not
          intended for use in the treatment or diagnosis of specific health
          problems or diseases and should never be considered a substitute for
          veterinary care. Each animal is unique and may respond to treatments
          differently. If your pet is in medical distress please seek veterinary
          care immediately.
        </p>
      </div>
    </section>
  );
}
