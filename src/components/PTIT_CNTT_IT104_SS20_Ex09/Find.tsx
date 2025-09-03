import React, { useState } from 'react'

export default function Find() {
    const data = [
        {
            id: 1,
            name: "Apple Iphone 13",
            description: "Smartphone mới nhất của Apple",
        },
        {
            id: 2,
            name: "Samsung Galaxy S21",
            description: "Smartphone Flagship của Samsung",
        },
        {
            id: 3,
            name: "OnePlus 9 Pro",
            description: "Smartphone hiệu suất cao từ OnePlus",
        },
        {
            id: 4,
            name: "Google Pixel 6",
            description: "Điện thoại thông minh của Google",
        },
        {
            id: 5,
            name: "Xiaomi Mi 11",
            description: "Điện thoại thông minh giá rẻ",
        },
    ]

    const [searchValue, setSearchValue] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value);
    }

    const filterData = searchValue.trim() === "" ? data : data.filter(item =>
        item.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        item.description.toLowerCase().includes(searchValue.toLowerCase())
    )

    return (
        <div>
            <h2>Thanh tìm kiếm sản phẩm</h2>
            <input type="text" placeholder='Nhập từ khóa tìm kiếm' onChange={handleChange} />
            <ul>
                {filterData.length > 0 ? (
                    filterData.map(item => (
                        <li key={item.id}>
                            <b>{item.name}</b> - {item.description}
                        </li>
                    ))
                ) : (
                    <p>Không tìm thấy kết quả nào</p>
                )}
            </ul>
        </div>
    )
}