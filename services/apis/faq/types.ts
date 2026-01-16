// GET FAQS CATEGORIES
export type GetFaqCategoriesApiPayload = {
    search?: string;
    isActive: boolean;
    page: number;
    limit: number;
};
export type GetFaqCategoriesApiResponse = {
    status: 'success' | 'error';
    message: string;
    data: {
        items: {
            _id: string;
            name: string;
            slug: string;
            description?: string;
            order: number;
            isActive: boolean;
            createdAt: string;
        }[],
        page: number;
        pages: number;
        total: number;
        limit: number;
    };
};


// GET ALL FAQS
export type GetAllFaqsApiPayload = {
    search?: string;
    isActive: boolean;
    page: number;
    limit: number;
    categoryId?: string;
    populateCategory: boolean;
};
export type GetAllFaqsApiResponse = {
    status: 'success' | 'error';
    message: string;
    data: {
        items: {
            _id: string;
            question: string;
            answer: string;
            category: {
                name: string;
                slug: string;
                description?: string;
                order: number;
                isActive: boolean;
                createdAt: string;
            };
            order: number;
            isActive: boolean;
            createdAt: string;
            updatedAt: string;
        }[],
        page: number;
        pages: number;
        total: number;
        limit: number;
    };
};
