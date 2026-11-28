import { WidgetRegistry } from "@/shared/components/widgets/WidgetRegistry";
import type { productItem } from "@/types/products";

type WidgetProps =
  | {
      id: number;
      type: "bannerCarousel";
    }
  | {
      id: number;
      type: "productGrid";
      title?: string;
      categoryPath?: string;
      department?: string;
      brand?: string;
      limit?: number;
    }
  | {
      id: number;
      type: "productCard";
      product: productItem;
    };

export default function WidgetRenderer({
  widget,
}: {
  widget: WidgetProps;
}) {
  // ProductGrid needs filtering props
  if (widget.type === "productGrid") {
    const Component = WidgetRegistry.productGrid;

    return <Component {...widget} />;
  }

  // ProductCard requires a product
  if (widget.type === "productCard") {
    const Component = WidgetRegistry.productCard;

    return <Component product={widget.product} />;
  }

  // Other widgets don't require props
  const Component = WidgetRegistry[widget.type];

  if (!Component) return null;

  return <Component />;
}