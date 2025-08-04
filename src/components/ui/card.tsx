import * as React from 'react';
import { cn } from '@/lib/utils';
import {
  Heart,
  Users,
  Wifi,
  Car,
  BedDouble,
  AirVent,
  Utensils,
  Coffee,
  Dumbbell,
  Bath,
  Home,
} from 'lucide-react';
import { isRoomLiked, toggleRoomLike } from '@/lib/room';

const iconMap: Record<string, React.ElementType> = {
  wifi: Wifi,
  car: Car,
  bed: BedDouble,
  ac: AirVent,
  kitchen: Utensils,
  coffee: Coffee,
  gym: Dumbbell,
  bath: Bath,
  home: Home,
};

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: 'default' | 'horizontal' | 'vertical';
    imageUrl?: string;
    name?: string;
    description?: string;
    price?: string;
    roomType?: string;
    roomLevel?: string;
    floor?: string;
    maxPeople?: number;
    finalPrice?: number;
    discountRate?: number;
    status?: string;
    alwaysLiked?: boolean;
    onRemove?: () => void;  
    amenities?: {
      name: string;
      icon: string;
    }[];
  }
>(
  (
    {
      className,
      variant = 'default',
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
      alwaysLiked = false,
      onRemove,
      ...props
    },
    ref
  ) => {
    const [isLiked, setIsLiked] = React.useState<boolean>(
      alwaysLiked ? true : name ? isRoomLiked(name) : false
    );

    React.useEffect(() => {
      if (alwaysLiked) {
        setIsLiked(true);
      } else if (name) {
        setIsLiked(isRoomLiked(name));
      }
    }, [alwaysLiked, name]);

    const handleHeartClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (alwaysLiked && onRemove) {
    onRemove();
    return;
  }
      if (alwaysLiked) return;
      if (name) {
        const newLikeState = toggleRoomLike(name);
        setIsLiked(newLikeState);
      }
    };

    if (variant === 'horizontal' && imageUrl && name && description && price) {
      return (
        <div
          ref={ref}
          className={cn(
            'relative flex items-center w-full max-w-[865px] h-[256px] rounded-xl border p-2 gap-4 shadow-lg bg-white transition-all duration-200 hover:shadow-xl hover:border-gray-300 hover:scale-[1.01]',
            className
          )}
          {...props}
        >
          {typeof discountRate === 'number' && (
            <img
              src="/images/offer-tag.png"
              alt="Offer Tag"
              className="absolute -top-2.5 -right-6 w-[147.32px] h-[150px] z-30"
            />
          )}

          {/* Left: Image */}
          <div className="relative w-[200px] h-full rounded-tl-lg rounded-bl-lg overflow-hidden">
            <img src={imageUrl} alt={name} className="object-cover w-full h-full" />
            <div className="absolute inset-0 bg-black/25" />
            <div
              className="absolute top-2 left-2 bg-white/80 rounded-full w-[24px] h-[24px] flex items-center justify-center cursor-pointer z-10"
              onClick={handleHeartClick}
            >
              <Heart
                className={cn(
                  'w-[20px] h-[20px]',
                  isLiked ? 'text-red-500 fill-red-500' : 'text-gray-800'
                )}
              />
            </div>
            <div className="absolute bottom-2 right-2 bg-white text-black text-xs px-1.5 py-0.5 rounded">
              8.2
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex items-center justify-between flex-1 p-2">
            <div className="flex flex-col justify-between py-1 space-y-3">
              <div className="space-y-1">
                <h2 className="text-xl font-bold">{name}</h2>
                <p className="flex gap-3 text-sm text-gray-600">
                  <Users className="w-5 h-5 text-gray-600" /> {maxPeople || 1}{' '}
                  {maxPeople && maxPeople > 1 ? 'People' : 'Person'}
                </p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {amenities.slice(0, 3).map((a, i) => {
                    const Icon = iconMap[a.icon] || Home;
                    return (
                      <div key={i} className="flex items-center gap-1 text-sm text-gray-600">
                        <Icon className="w-5 h-5" />
                        <span>{a.name}</span>
                      </div>
                    );
                  })}
                  {amenities.length > 3 && <span className="text-sm text-gray-600">...</span>}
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
                {description && <p className="text-gray-400">{description}</p>}
              </div>
            </div>
            <div className="flex flex-col items-center justify-center h-full px-4 text-right">
              <div className="space-y-1">
                <div className="flex items-center gap-x-20">
                  {typeof discountRate === 'number' && (
                    <p className="text-sm font-semibold text-red-500">{discountRate}% Off</p>
                  )}
                  <p className="text-xl font-bold text-green-700">${finalPrice ?? price}</p>
                </div>
              </div>
              <a
                href="#"
                className="mt-1 text-sm font-bold text-blue-600 cursor-pointer hover:underline"
              >
                See Availability
              </a>
            </div>
          </div>
        </div>
      );
    }

    if (variant === 'vertical' && imageUrl && name && description) {
      return (
        <div
          ref={ref}
          className={cn(
            'w-[288px] h-[367px] rounded-lg border border-gray-200 bg-white shadow-md p-2 pb-6 transition-all duration-200 hover:shadow-lg hover:border-gray-300 hover:scale-[1.01]',
            className
          )}
          {...props}
        >
          <div className="relative w-full h-[203px] rounded-md overflow-hidden">
            <img src={imageUrl} alt={name} className="w-[272px] h-full object-cover" />
            <div className="absolute inset-0 bg-black/25" />
            <div
              className="absolute top-2 left-2 bg-white/80 rounded-full w-[24px] h-[24px] flex items-center justify-center cursor-pointer z-10"
              onClick={handleHeartClick}
            >
              <Heart
                className={cn(
                  'w-[18px] h-[18px]',
                  isLiked ? 'text-red-500 fill-red-500' : 'text-gray-800'
                )}
              />
            </div>
            <div className="absolute bottom-2 right-2 bg-white text-black text-xs px-1.5 py-0.5 rounded">
              8.2
            </div>
          </div>
          <div className="mt-4 space-y-3">
            <h2 className="text-lg font-bold leading-tight">{name}</h2>
            <p className="text-xs text-gray-500 uppercase">{roomType}</p>
            <p className="mt-1 text-sm font-semibold">{roomLevel}</p>
            <p className="text-sm text-gray-600">
              {description.length > 30 ? `${description.slice(0, 30)}...` : description}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn('rounded-xl border bg-card text-card-foreground shadow', className)}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />
  )
);
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('font-semibold leading-none tracking-tight', className)}
      {...props}
    />
  )
);
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('text-sm text-muted-foreground', className)} {...props} />
  )
);
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
  )
);
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center p-6 pt-0', className)} {...props} />
  )
);
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
