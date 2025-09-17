import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ToggleWishlist } from '../Slices/ProductSlice'



const ThisMonth = ({ love, eyee, dress, heading, pure, puree, img, math, product }) => {
    const dispatch = useDispatch();
    const wishlist = useSelector((state) => state.allProduct.wishlist);

    const handleToggle = () => {
        const p = product || { id: heading || dress, title: heading };
        dispatch(ToggleWishlist(p));
    }

    const isFavorited = () => {
        if(!wishlist) return false;
        return wishlist.findIndex(item => item.id === (product?.id || heading || dress)) !== -1;
    }

    return (
        <>
            
                <div>
                    <div className='w-[270px] h-[350px] bg-white  mt-[50px]'>
                        <div className='w-[270px] h-[250px] bg-[#F5F5F5] flex '>
                            <div className='ml-[200px] mt-[20px]'>
                                <img src={love} alt="" className='cursor-pointer' onClick={handleToggle} />
                                <img src={eyee} alt="" className='mt-[10px]' />
                            </div>
                        </div>
                        <div className='mt-[-210px] ml-[30px]'>
                            <img src={dress} alt="" />
                        </div>
                        <div className='mt-[40px] space-y-1'>
                            <h2 className='font-medium text-[16px]'>{heading}</h2>
                            <div className='flex gap-2'>
                                <p className='text-[#DB4444]'>{pure}</p>
                                <p>{puree}</p>
                            </div>
                            <div className='flex gap-2'>
                                <img src={img} alt="" />
                                <p>{math}</p>
                            </div>
                        </div>
                    </div>
                </div>
            
        </>
    )
}

export default ThisMonth