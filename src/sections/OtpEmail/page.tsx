
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/shared/Header";
export default function VerifyEmailPage() {
  return (
    <main className="flex flex-col min-h-screen justify-end">
      <div className="w-full max-w-[600px] bg-[#F4F8F8] mx-auto" style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}>
          <Header title="Your TravelRTT Verification Code" />
          {/* Main Content */}
          <section className="flex flex-col items-center text-center px-4 py-8">
            <Image
              src="/assets/images/logo.svg"
              alt="TravelRTT Logo"
              width={120}
              height={50}
            />

            <Separator className="my-4 w-full max-w-xl bg-[#828282]" />

            <h2 className="text-xl font-semibold text-gray-90 mb-5">
              Verify your email address.
            </h2>
            <p className="text-gray-60 mt-2">
              Enter this code in the app to continue your registration
            </p>

            {/* OTP Box */}
            <div className="mt-6 bg-[#D45C00] text-white text-3xl tracking-widest px-4 py-2 rounded-lg">
              1 2 3 4 5 6
            </div>

            <p className="text-gray-60 mt-2 text-sm">
              This code is valid for 10 minutes.
            </p>

            <p className="text-gray-80 font-semibold mt-8 text-sm">
              Didn’t request this? Please ignore this email.
            </p>
          </section>
        </div>
    </main>
  );
}