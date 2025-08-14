import Header from "@/components/shared/Header";
import CardDetails from "@/components/shared/CardDetails";
import { Button } from "@react-email/components";

export default function NewLoginEmailSection() {
    return (
        <main className="flex flex-col min-h-screen bg-[#F8F8F8] justify-end">
            <div className="w-full max-w-[600px] bg-white mx-auto" style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}>
                <Header title="New Login to Your TravelRTT Account" />
                <section className="flex flex-col items-center py-6 sm:py-10">
                    <h2 className="text-xl text-gray-90 mb-2 px-4 sm:px-8 text-start w-full">Hi Sarah,</h2>
                    <p className="text-gray-600 mb-6 w-full px-4 sm:px-8 text-start">
                        Your account was just accessed from a new device or location:
                    </p>
                    <CardDetails
                        device="MacBook Pro"
                        location="Lagos, Nigeria"
                        time="Aug 14, 2025, 10:30 AM"
                        address="192.168.1.1"
                        deviceName="iPhone 15 Pro - Safari Browser"
                    />
                    <p className="text-gray-60 mb-6 w-full px-6 sm:px-8 text-start">
                        If this was you, no further action is needed. If not, please reset your password immediately to secure your account.
                    </p>
                    <div className="w-full px-4 sm:px-8 flex justify-center">
                        <Button
                            href="#"
                            className="block bg-[#001F3F] text-white text-center font-semibold transition mb-2"
                            style={{ width: '188px', height: '38px', borderRadius: '8px', padding: '10px', gap: '8px', opacity: 1 }}
                        >
                            Secure My Account
                        </Button>
                    </div>
                    <p className="text-gray-60 mt-4 px-4 sm:px-8 w-full text-start">
                        You&lsquo;re receiving this email because of activity on your TravelRTT account. If you have any questions, contact our <span className="text-[#D45C00]">support team</span>.
                    </p>
                </section>
            </div>
        </main>
    );
}
