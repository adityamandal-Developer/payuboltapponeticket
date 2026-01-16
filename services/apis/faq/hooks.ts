// import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
// import { getAllFaqsApi, getFaqCategoriesApi } from "./api"
// import { GetAllFaqsApiPayload, GetFaqCategoriesApiPayload } from "./types"

// // GET FAQS CATEGORIES
// export const useFetchGetFaqCategories = (payload: GetFaqCategoriesApiPayload) => {
//     return useQuery({
//         queryKey: ["getFaqCategoriesApi", payload],
//         queryFn: () => getFaqCategoriesApi(payload)
//     })
// }

// // GET ALL FAQS
// export const useFetchGetAllFaqs = (
//     payload: Omit<GetAllFaqsApiPayload, "page" | "limit" | "isActive" | "populateCategory">
// ) => {
//     return useInfiniteQuery({
//         queryKey: ["getAllFaqsApi", payload],
//         queryFn: ({ pageParam }) =>
//             getAllFaqsApi({
//                 page: pageParam,
//                 limit: 50, // or expose as a parameter
//                 isActive: true,
//                 populateCategory: true,
//                 ...payload,
//             }),
//         initialPageParam: 1,
//         getNextPageParam: lastPage => {
//             const { page, pages } = lastPage.data;
//             return page < pages ? page + 1 : undefined; // stop if last page
//         },
//     })
// }


import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { getFaqCategoriesApi, getAllFaqsApi } from './api';
import {
    GetFaqCategoriesApiPayload,
    GetFaqCategoriesApiResponse,
    GetAllFaqsApiPayload,
    GetAllFaqsApiResponse,
} from './types';

// ----------------------------
// Hook for FAQ Categories
// ----------------------------
export const useFaqCategories = (
    overrides?: Partial<GetFaqCategoriesApiPayload>,
    options?: UseQueryOptions<GetFaqCategoriesApiResponse, unknown>
) => {
    // default params
    const defaultPayload: GetFaqCategoriesApiPayload = {
        page: 1,
        limit: 50,
        isActive: true,
    };

    const payload = { ...defaultPayload, ...overrides };

    return useQuery({
        queryKey: ['faqCategories', payload],
        queryFn: () => getFaqCategoriesApi(payload),
        ...options,
    });
};

// ----------------------------
// Hook for All FAQs
// ----------------------------
export const useAllFaqs = (
    overrides?: Partial<GetAllFaqsApiPayload>,
    options?: UseQueryOptions<GetAllFaqsApiResponse, unknown>
) => {
    // default params
    const defaultPayload: GetAllFaqsApiPayload = {
        page: 1,
        limit: 50,
        isActive: true,
        populateCategory: true,
    };

    const payload = { ...defaultPayload, ...overrides };

    return useQuery({
        queryKey: ['allFaqs', payload],
        queryFn: () => getAllFaqsApi(payload),
        ...options,
    });
};
