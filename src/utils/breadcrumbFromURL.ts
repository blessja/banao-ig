'use client';
import { usePathname, useSearchParams } from "next/navigation";

function decodeBreadcrumbs(path: string): string[] {
    const decodedPath = decodeURIComponent(path);
    const breadcrumbs = decodedPath.split('/');
    const filteredBreadcrumbs = breadcrumbs.filter(crumb => crumb);
    return filteredBreadcrumbs;
}

export const useBreadcrumbFromURL = () => {
    const path = usePathname();
    const searchParams = useSearchParams();
    const queryString = searchParams.toString();
    const breadcrumbStrings = decodeBreadcrumbs(path);

    const breadcrumbs = breadcrumbStrings.map((crumb, index) => {
        const href = '/' + breadcrumbStrings.slice(0, index + 1).join('/') + (queryString ? '?' + queryString : '');
        return { label: crumb, href: href };
    });

    return breadcrumbs;
}
