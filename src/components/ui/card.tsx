import * as React from "react"
import { cn } from "@/lib/utils"
import { Heart, Users  } from "lucide-react"
import offerTag from "@/assets/images/offer-tag.png"
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "horizontal" | "vertical"
    imageUrl?: string
    name?: string
    description?: string
    price?: string
    roomType?: string
    roomLevel?: string
    floor?: string
    maxPeople?: number
    finalPrice?: number
    discountRate?: number
    status?: string
    amenities?: {
      name: string
      icon: string
    }[]
  }
>(
  (
    {
      className,
      variant = "default",
      imageUrl,
      name,
      description,
      price,
      roomType,
      roomLevel,
      floor,
      maxPeople,
      finalPrice,
      discountRate,
      status,
      amenities = [],
      ...props
    },
    ref
  ) => {
    if (
      variant === "horizontal" &&
      imageUrl &&
      name &&
      description &&
      price
    ) {
      return (
        <div
          ref={ref}
          className={cn(
            "relative flex items-center w-full max-w-[865px] h-[256px] rounded-xl border p-2 gap-4 shadow-lg bg-white transition-all duration-200 hover:shadow-xl hover:border-gray-300 hover:scale-[1.01]",
            className
          )}
          {...props}
        >
        {typeof discountRate === "number" && (
          <img
            src={offerTag}
            alt="Offer Tag"
            className="absolute -top-2.5 -right-6 w-[147.32px] h-[150px] z-30"
          />
        )}
        {/* Left: Image */}
        <div className="relative w-[200px] h-full rounded-tl-lg rounded-bl-lg overflow-hidden">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/25" />

          <div className="absolute top-2 left-2 bg-white/80 rounded-full w-[24px] h-[24px] flex items-center justify-center">
            <Heart className="w-[20px] h-[20px] text-gray-800" />
          </div>

          <div className="absolute bottom-2 right-2 bg-white text-black text-xs px-1.5 py-0.5 rounded">
            8.2
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-1 justify-between items-center p-2">
          {/* LEFT SIDE */}
          <div className="flex flex-col justify-between space-y-3 py-1">
            <div className="space-y-1">
              <h2 className="text-xl font-bold">{name}</h2>
              <p className="flex gap-3 text-sm text-gray-600">
                <Users className="w-5 h-5 text-gray-600" /> {maxPeople || 1}{" "}
                {maxPeople && maxPeople > 1 ? "People" : "Person"}
              </p>

              <div className="flex gap-2 flex-wrap mt-1">
                {amenities.slice(0, 3).map((a, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1 text-sm text-gray-600"
                  >
                    <img src={a.icon} alt={a.name} className="w-5 h-5" />
                    <span>{a.name}</span>
                  </div>
                ))}
                {amenities.length > 3 && (
                  <span className="text-sm text-gray-600">...</span>
                )}
              </div>
            </div>

            <div className="space-y-1 text-sm">
              {roomLevel && (
                <p className="text-gray-500">
                  <strong>Level:</strong> {roomLevel}
                </p>
              )}
              {roomType && (
                <p className="text-gray-500">
                  <strong>Type:</strong> {roomType}
                </p>
              )}
              {floor && (
                <p className="text-gray-500">
                  <strong>Floor:</strong> {floor}
                </p>
              )}
              {status && (
                <p className="text-gray-500">
                  <strong>Status:</strong> {status}
                </p>
              )}
              {description && (
                <p className="text-gray-400">{description}</p>
              )}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col items-center justify-center text-right h-full px-4">
            <div className="space-y-1">
              <div className="flex items-center gap-x-20">
                {typeof discountRate === "number" && (
                  <p className="text-sm text-red-500 font-semibold">
                    {discountRate}% Off
                  </p>
                )}
                <p className="text-xl text-green-700 font-bold">
                  ${finalPrice ?? price}
                </p>
              </div>
            </div>
            <a
              href="#"
              className="text-sm text-blue-600 font-bold cursor-pointer hover:underline mt-1"
            >
              See Availability &gt;
            </a>
          </div>
        </div>
      </div>
      )
    }

    if (variant === "vertical" && imageUrl && name && description) {
      return (
        <div
          ref={ref}
          className={cn(
            "w-[288px] h-[367px] rounded-lg border border-gray-200 bg-white shadow-md p-2 pb-6 transition-all duration-200 hover:shadow-lg hover:border-gray-300 hover:scale-[1.01]",
            className
          )}
          {...props}
        >
          <div className="relative w-full h-[203px] rounded-md overflow-hidden">
            <a href="#">
              <img
                src={imageUrl}
                alt={name}
                className="w-[272px] h-full object-cover"
              />
            </a>
            <div className="absolute inset-0 bg-black/25" />

            <div className="absolute top-2 left-2 bg-white/80 rounded-full w-[24px] h-[24px] flex items-center justify-center">
              <Heart className="w-[18px] h-[18px] text-gray-800" />
            </div>

            <div className="absolute bottom-2 right-2 bg-white text-black text-xs px-1.5 py-0.5 rounded">
              8.2
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <h2 className="text-lg font-bold leading-tight">{name}</h2>
            <p className="text-xs text-gray-500 uppercase">{roomType}</p>
            <p className="text-sm font-semibold mt-1">{roomLevel}</p>
            <p className="text-sm text-gray-600">
              {description.length > 30 ? `${description.slice(0, 30)}...` : description}
            </p>
          </div>
        </div>

      )
    }

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl border bg-card text-card-foreground shadow",
          className
        )}
        {...props}
      />
    )
  }
)
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("font-semibold leading-none tracking-tight", className)}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
}
