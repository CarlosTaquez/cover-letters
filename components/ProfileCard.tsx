import Image from "next/image"
import { Star, Clock, DollarSign } from "lucide-react"

interface ProfileCardProps {
  name: string
  role: string
  price: string
  hours: string
  avatar: string
  headerImage: string
  dark?: boolean
}

export default function ProfileCard({
  name,
  role,
  price,
  hours,
  avatar,
  headerImage,
  dark = false,
}: ProfileCardProps) {
  return (
    <div
      className={`w-full max-w-[320px] rounded-3xl p-6 shadow-xl transition hover:scale-[1.02]
      ${dark ? "bg-black text-white" : "bg-white text-black"}`}
    >
      {/* Header image */}
      <div className="relative h-36 w-full rounded-2xl overflow-hidden mb-5">
        <Image
          src={headerImage}
          alt={`${role} header`}
          fill
          className="object-cover"
        />
      </div>

      {/* Avatar + info */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative h-12 w-12 rounded-full overflow-hidden">
          <Image
            src={avatar}
            alt={name}
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h3 className="font-semibold text-lg">{name}</h3>
          <p className="text-sm opacity-70">{role}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-between items-center text-sm mb-6">
        <div className="flex items-center gap-1">
          <Star size={18} /> 5.0
        </div>
        <div className="flex items-center gap-1">
          <DollarSign size={18} /> {price}
        </div>
        <div className="flex items-center gap-1">
          <Clock size={18} /> {hours}
        </div>
      </div>

      {/* Button */}
      <button
        className={`w-full rounded-xl py-3 font-medium transition
        ${dark
          ? "bg-blue-600 hover:bg-blue-500 text-white"
          : "bg-gray-100 hover:bg-gray-200 text-black"}`}
      >
        Get in touch
      </button>
    </div>
  )
}
