import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, Crown, Check, Info, AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/layout/Layout";
import { cn } from "@/lib/utils";

// Mock time slots
const timeSlots = [
  { id: "09:00", time: "09:00 AM", availableSeats: 8 },
  { id: "10:30", time: "10:30 AM", availableSeats: 14 },
  { id: "12:00", time: "12:00 PM", availableSeats: 3 },
  { id: "14:00", time: "02:00 PM", availableSeats: 0 },
  { id: "15:30", time: "03:30 PM", availableSeats: 10 },
  { id: "17:00", time: "05:00 PM", availableSeats: 6 },
];

const TOTAL_SEATS = 14;

const Booking = () => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [rideType, setRideType] = useState<"sharing" | "private">("sharing");
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  // Generate dates for the next 14 days
  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const dates = generateDates();

  const getSlotInfo = (slotId: string) => {
    return timeSlots.find((s) => s.id === slotId);
  };

  const handleSeatClick = (seatNumber: number) => {
    if (rideType === "private") return;

    const slotInfo = getSlotInfo(selectedSlot || "");
    if (!slotInfo) return;

    const occupiedSeats = TOTAL_SEATS - slotInfo.availableSeats;
    if (seatNumber <= occupiedSeats) return; // Seat is occupied

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const renderSeatMap = () => {
    const slotInfo = getSlotInfo(selectedSlot || "");
    const occupiedSeats = slotInfo ? TOTAL_SEATS - slotInfo.availableSeats : 0;

    return (
      <div className="bg-card rounded-2xl p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-xl font-semibold">Select Your Seats</h3>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="seat-available w-6 h-6 rounded" />
              <span className="text-muted-foreground">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="seat-selected w-6 h-6 rounded" />
              <span className="text-muted-foreground">Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="seat-occupied w-6 h-6 rounded" />
              <span className="text-muted-foreground">Occupied</span>
            </div>
          </div>
        </div>

        {/* Boat Visual */}
        <div className="relative max-w-md mx-auto">
          {/* Boat Shape */}
          <div className="relative bg-muted/50 rounded-t-[100px] rounded-b-3xl p-8 pt-16">
            {/* Captain's Area */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-primary/20 px-4 py-1 rounded-full text-xs text-primary font-medium">
              Captain's Area
            </div>

            {/* Seats Grid */}
            <div className="grid grid-cols-4 gap-3">
              {[...Array(TOTAL_SEATS)].map((_, index) => {
                const seatNumber = index + 1;
                const isOccupied = seatNumber <= occupiedSeats;
                const isSelected = rideType === "private" || selectedSeats.includes(seatNumber);

                return (
                  <button
                    key={seatNumber}
                    onClick={() => handleSeatClick(seatNumber)}
                    disabled={isOccupied || rideType === "private"}
                    className={cn(
                      "seat",
                      isOccupied
                        ? "seat-occupied"
                        : isSelected
                        ? "seat-selected"
                        : "seat-available"
                    )}
                  >
                    {seatNumber}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Boat Front */}
          <div className="h-8 bg-muted/50 rounded-b-[50px] mx-8" />
        </div>

        {rideType === "sharing" && (
          <p className="text-center text-sm text-muted-foreground mt-6">
            {selectedSeats.length} seat{selectedSeats.length !== 1 ? "s" : ""} selected
          </p>
        )}
        {rideType === "private" && (
          <p className="text-center text-sm text-muted-foreground mt-6">
            All 14 seats are reserved for your private ride
          </p>
        )}
      </div>
    );
  };

  const canProceed = () => {
    if (step === 1) return selectedDate && selectedSlot;
    if (step === 2) return rideType === "private" || selectedSeats.length > 0;
    if (step === 3) return formData.name && formData.phone && formData.email;
    return false;
  };

  return (
    <Layout>
      {/* Header */}
      <section className="pt-12 pb-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Book Your Ride
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Select your preferred date, time, and seats for an unforgettable boat experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-6 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center gap-4 md:gap-8">
            {[
              { num: 1, label: "Date & Time" },
              { num: 2, label: "Select Seats" },
              { num: 3, label: "Your Details" },
              { num: 4, label: "Confirm" },
            ].map((s, index) => (
              <div key={s.num} className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex items-center gap-2",
                    step >= s.num ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                      step > s.num
                        ? "bg-primary text-primary-foreground"
                        : step === s.num
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                  </div>
                  <span className="hidden md:inline text-sm font-medium">{s.label}</span>
                </div>
                {index < 3 && (
                  <div className="w-8 md:w-16 h-0.5 bg-muted">
                    <div
                      className={cn(
                        "h-full bg-primary transition-all duration-300",
                        step > s.num ? "w-full" : "w-0"
                      )}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Content */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Step 1: Date & Time */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              {/* Ride Type Selection */}
              <div className="grid md:grid-cols-2 gap-4">
                <button
                  onClick={() => setRideType("sharing")}
                  className={cn(
                    "p-6 rounded-xl border-2 text-left transition-all duration-200",
                    rideType === "sharing"
                      ? "border-secondary bg-secondary/5"
                      : "border-border hover:border-secondary/50"
                  )}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Users className={cn("w-6 h-6", rideType === "sharing" ? "text-secondary" : "text-muted-foreground")} />
                    <span className="font-display text-xl font-semibold">Sharing Ride</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Per-seat booking, shared with others</p>
                </button>
                <button
                  onClick={() => {
                    setRideType("private");
                    setSelectedSeats([]);
                  }}
                  className={cn(
                    "p-6 rounded-xl border-2 text-left transition-all duration-200",
                    rideType === "private"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Crown className={cn("w-6 h-6", rideType === "private" ? "text-primary" : "text-muted-foreground")} />
                    <span className="font-display text-xl font-semibold">Private Ride</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Full boat booking, complete privacy</p>
                </button>
              </div>

              {/* Date Selection */}
              <div className="bg-card rounded-2xl p-6 border border-border">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-lg font-semibold">Select Date</h3>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {dates.map((date) => {
                    const isSelected = selectedDate?.toDateString() === date.toDateString();
                    const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
                    const dayNum = date.getDate();
                    const monthName = date.toLocaleDateString("en-US", { month: "short" });

                    return (
                      <button
                        key={date.toISOString()}
                        onClick={() => {
                          setSelectedDate(date);
                          setSelectedSlot(null);
                        }}
                        className={cn(
                          "flex-shrink-0 p-3 rounded-xl text-center min-w-[70px] transition-all duration-200",
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted hover:bg-muted/80"
                        )}
                      >
                        <p className="text-xs font-medium opacity-70">{dayName}</p>
                        <p className="text-xl font-bold">{dayNum}</p>
                        <p className="text-xs opacity-70">{monthName}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              {selectedDate && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-card rounded-2xl p-6 border border-border"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-primary" />
                    <h3 className="font-display text-lg font-semibold">Select Time Slot</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {timeSlots.map((slot) => {
                      const isSelected = selectedSlot === slot.id;
                      const isFull = slot.availableSeats === 0;

                      return (
                        <button
                          key={slot.id}
                          onClick={() => !isFull && setSelectedSlot(slot.id)}
                          disabled={isFull}
                          className={cn(
                            "p-4 rounded-xl text-center transition-all duration-200",
                            isFull
                              ? "bg-muted/50 text-muted-foreground cursor-not-allowed"
                              : isSelected
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted hover:bg-muted/80"
                          )}
                        >
                          <p className="font-semibold">{slot.time}</p>
                          {rideType === "sharing" && (
                            <p className={cn("text-xs mt-1", isSelected ? "text-primary-foreground/80" : "text-muted-foreground")}>
                              {isFull ? "Fully Booked" : `${slot.availableSeats} seats left`}
                            </p>
                          )}
                          {rideType === "private" && (
                            <p className={cn("text-xs mt-1", isSelected ? "text-primary-foreground/80" : "text-muted-foreground")}>
                              {isFull ? "Not Available" : "Available"}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 2: Seat Selection */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              {renderSeatMap()}
            </motion.div>
          )}

          {/* Step 3: User Details */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-card rounded-2xl p-6 border border-border"
            >
              <h3 className="font-display text-xl font-semibold mb-6">Your Details</h3>
              <div className="space-y-4 max-w-md">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter your phone number"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email address"
                    className="mt-1.5"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div className="bg-card rounded-2xl p-6 border border-border">
                <h3 className="font-display text-xl font-semibold mb-6">Booking Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Ride Type</span>
                    <span className="font-medium flex items-center gap-2">
                      {rideType === "sharing" ? <Users className="w-4 h-4" /> : <Crown className="w-4 h-4" />}
                      {rideType === "sharing" ? "Sharing Ride" : "Private Ride"}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium">{selectedDate?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-medium">{getSlotInfo(selectedSlot || "")?.time}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Seats</span>
                    <span className="font-medium">
                      {rideType === "private" ? "All 14 (Private)" : `${selectedSeats.length} seat${selectedSeats.length !== 1 ? "s" : ""}`}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Name</span>
                    <span className="font-medium">{formData.name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Phone</span>
                    <span className="font-medium">{formData.phone}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Email</span>
                    <span className="font-medium">{formData.email}</span>
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-secondary/5 rounded-2xl p-6 border border-secondary/20">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Payment Information</h4>
                    <p className="text-sm text-muted-foreground">
                      Payment can be made via UPI or Cash at the location. You will receive a confirmation 
                      via SMS and Email with all the details.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-accent/5 rounded-2xl p-6 border border-accent/20">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Backend Required</h4>
                    <p className="text-sm text-muted-foreground">
                      To complete the booking and receive confirmations, connect Lovable Cloud 
                      to enable database, notifications, and payment processing.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>
            <Button
              onClick={() => {
                if (step < 4) setStep(step + 1);
              }}
              disabled={!canProceed()}
              className="gradient-ocean text-primary-foreground gap-2"
            >
              {step === 4 ? "Confirm Booking" : "Continue"}
              {step < 4 && <ChevronRight className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Booking;
