import { Link } from "react-router-dom";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  brand?: string;
}

export const ProductCard = ({ id, name, price, image, brand }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden hover-lift border-border">
      <Link to={`/product/${id}`}>
        <div className="aspect-square overflow-hidden bg-sport-gray">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </div>
        <div className="p-4 space-y-2">
          {brand && (
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              {brand}
            </p>
          )}
          <h3 className="font-semibold text-foreground line-clamp-2">{name}</h3>
          <p className="text-xl font-bold text-primary">
            ${price.toFixed(2)}
          </p>
          <Button variant="sport" size="sm" className="w-full mt-2">
            View Details
          </Button>
        </div>
      </Link>
    </Card>
  );
};
