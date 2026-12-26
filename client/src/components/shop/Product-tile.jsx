import React from "react";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "@base-ui/react";
import { brandOptionsMap, categoryOptionsMap } from "@/config";
import { Badge } from "../ui/badge";

const ShoppingProductTile = ({
  product,
  handleGetProductDetails,
  handleAddToCart,
}) => {
  return (
    <Card className="w-full max-w-sm mx-auto p-0 ">
      <div onClick={() => handleGetProductDetails(product?._id)}>
        {/* Top div */}
        <div className="relative">
          <img
            src={product?.image}
            alt={product?.title}
            className="w-full h-75 object-cover rounded-t-lg"
          />
          {product?.salePrice > 0 ? (
            <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
              Sale
            </Badge>
          ) : null}
        </div>
        {/* Card content div */}
        <CardContent className="p-4">
          {/* title */}
          <h2 className="text-xl font-bold mb-2">{product?.title}</h2>
          {/* brand and category section */}
          <div className="flex justify-between items-center mb-2 ">
            <span className="text-sm text-muted-foreground">
              {categoryOptionsMap[product?.category]}
            </span>
            <span>{brandOptionsMap[product?.brand]}</span>
          </div>
          {/* product price section */}
          <div className="flex justify-start gap-2 items-center mb-2 ">
            <span
              className={`${product?.salePrice > 0 ? "line-through text-sm" : ""} text-lg font-semibold text-primary`}
            >
              ${product?.price}
            </span>
            {product?.salePrice > 0 ? (
              <span className="text-xl font-semibold text-primary">
                {product?.salePrice}
              </span>
            ) : null}
          </div>
        </CardContent>
        {/* Footer div */}
      </div>
      <CardFooter>
        <Button onClick={() => handleAddToCart(product._id)} className="w-full">
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ShoppingProductTile;
