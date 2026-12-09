    import { prisma } from "@/lib/prisma";
    import ShopClient from "./ShopClient";

    export default async function ShopPage() {
    const products = await prisma.product.findMany({
        orderBy: { id: "asc" },
    });

    return <ShopClient products={products} />;
}
export const revalidate = 60; // refresh the product list at most once a minute