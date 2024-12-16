import {HiOutlinePhone} from "react-icons/hi";
import {IoLocationOutline} from "react-icons/io5";
import {MdOutlineEmail} from "react-icons/md";

export default function TopContactBox() {

    return (
        <div
            className="bg-primary w-full h-10 flex justify-evenly sm:justify-between px-3 md:px-5 xl:px-20 2xl:px28 items-center py-4 text-[10px] sm:text-sm font-semibold sm:font-medium">
            <a className="flex gap-1 md:gap-2 items-center" href="https://www.google.com/localservices/prolist?g2lbs=AOHF13nvNMGHIHZ644pG4uYLP6a_D3QJoaRYADMjA0sA_cDISEgWfyMAY91qlBinfXx4LLVwZV2Y&hl=ru-MD&gl=md&cs=1&ssta=1&q=donor%20auto&oq=donor%20auto&slp=MgBSAggCYAB6zgFDZ3BrYjI1dmNpQmhkWFJ2U0tDTGc3dVdyNENBQ0ZvVUVBQVFBUmdBR0FFaUNtUnZibTl5SUdGMWRHLVNBUWhqWVhKZmQyRnphSm9CSkVOb1pFUlRWV2hPVFVjNWJsTXdWa3BSTUVadVUxVlNOV1ZGY0hsak0xSkNVbEpCUXFvQk1oQUJNaDRRQVNJYUFRZzhOdFg0M1BwZ3RtX0c3cVd0QnB2VExfUy13UXdqUkE0eURoQUNJZ3BrYjI1dmNpQmhkWFJ2LWdFRUNBQVFNQZIBHgoNL2cvMTFoNW1xMWtmMAoNL2cvMTFoMDh0cjNmbQ%3D%3D&src=2&spp=Cg0vZy8xMWg1bXExa2YwOqgBV2hRUUFCQUJHQUFZQVNJS1pHOXViM0lnWVhWMGI1SUJDR05oY2w5M1lYTm9tZ0VrUTJoa1JGTlZhRTVOUnpsdVV6QldTbEV3Um01VFZWSTFaVVZ3ZVdNelVrSlNVa0ZDcWdFeUVBRXlIaEFCSWhvQkNEdzIxZmpjLW1DMmI4YnVwYTBHbTlNdjlMN0JEQ05FRGpJT0VBSWlDbVJ2Ym05eUlHRjFkRzg9&serdesk=1&lrlstt=1733151911146&ved=2ahUKEwj70Iv7rYmKAxVXh_0HHXLuA4cQvS56BAgmEAE&scp=ChlnY2lkOmF1dG9fdHVuZV91cF9zZXJ2aWNlElISEgmhabcoNnzJQBE83UlXMNbRNyIk0KDRi9GI0LrQsNC90L7QstC60LAsINCa0LjRiNC40L3RkdCyKhQN0sEFHBUSlycRHVELDxwlvbM2ETABGgpkb25vciBhdXRvIgpkb25vciBhdXRvKhTQkNCy0YLQvtGC0Y7QvdC40L3Qsw%3D%3D" target="_blank">
                <IoLocationOutline className="min-w-4 min-h-4"/>
                Str. Petru Rareș 77/1, Chișinău
            </a>
            <div className="flex sm:gap-4 items-center">
                <a className="flex items-center gap-1 sm:gap-2" href="tel:+373 206-214-2298">
                    <HiOutlinePhone className="min-w-4 min-h-4"/>
                        +373 206-214-2298
                </a>
                <a className="hidden sm:flex items-center gap-1 sm:gap-2" href="mailto:support@donorauto.md">
                    <MdOutlineEmail className="min-w-4 min-h-4"/>
                    support@donorauto.md
                </a>
            </div>
        </div>
    );
};