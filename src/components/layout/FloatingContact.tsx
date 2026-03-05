import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingContact = () => {
    const phoneNumber = "919361250941";

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3">
            {/* WhatsApp Button */}
            <a
                href={`https://wa.me/${phoneNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
            >
                <Button
                    size="icon"
                    className="w-16 h-16 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-green-900/20 hover:scale-110 transition-all duration-300 [&_svg]:size-10"
                >
                    {/* Standard Filled WhatsApp Icon */}
                    <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-10 h-10"
                    >
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.506-.669-.516-.173-.009-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                </Button>
            </a>

            {/* Phone Button */}
            <a
                href={`tel:+${phoneNumber}`}
                aria-label="Call Us"
            >
                <Button
                    size="icon"
                    className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 hover:scale-110 transition-all duration-300 [&_svg]:size-10"
                >
                    {/* Standard Filled Phone/Receiver Icon (Material/FontAwesome style) */}
                    <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-10 h-10"
                    >
                        <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-2.2 2.2c-3.23-1.61-5.81-4.19-7.42-7.42l2.2-2.2c.27-.27.36-.66.24-1.01-.36-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 2.05 3 2.5 3 3.06c0 9.32 7.6 16.94 16.94 16.94.56 0 1.01-.45 1.01-.99v-2.63c0-.54-.45-.99-.99-.99z" />
                    </svg>
                </Button>
            </a>
        </div>
    );
};

export default FloatingContact;
