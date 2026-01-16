import React from 'react'
import Loader from './Loader';

type Props = {
    isFetchingNextPage: boolean;
};

const FooterComponentFlatlist = ({ isFetchingNextPage }: Props) => {
    if (!isFetchingNextPage) return null;
    return <Loader />
}

export default FooterComponentFlatlist;