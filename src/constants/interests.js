
export const interestOptions = [
    {
        value: "bongda",
        label: "Bóng đá",
        children: [
            { value: "bongda_vietnam", label: "Bóng đá Việt Nam" },
            { value: "bongda_ngoaihanganh", label: "Ngoại hạng Anh" },
            { value: "bongda_championsleague", label: "Champions League" },
            { value: "bongda_worldcup", label: "World Cup" },
        ],
    },
    {
        value: "tintuc",
        label: "Tin tức",
        children: [
            { value: "tintuc_trongnuoc", label: "Tin tức trong nước" },
            { value: "tintuc_nuocngoai", label: "Tin tức nước ngoài" },
            { value: "tintuc_kinhte", label: "Tin tức kinh tế" },
            { value: "tintuc_congnghe", label: "Tin tức công nghệ" },
        ],
    },
    {
        value: "amnhac",
        label: "Âm nhạc",
        children: [
            { value: "amnhac_pop", label: "Nhạc Pop" },
            { value: "amnhac_rock", label: "Nhạc Rock" },
            { value: "amnhac_trutinh", label: "Nhạc trữ tình" },
            { value: "amnhac_edm", label: "Nhạc EDM" },
            { value: "amnhac_codien", label: "Nhạc cổ điển" },
        ],
    },
    {
        value: "phim",
        label: "Phim ảnh",
        children: [
            { value: "phim_hanhdong", label: "Phim hành động" },
            { value: "phim_tinhcam", label: "Phim tình cảm" },
            { value: "phim_hoathinh", label: "Phim hoạt hình" },
            { value: "phim_kinhdi", label: "Phim kinh dị" },
            { value: "phim_hanquoc", label: "Phim Hàn Quốc" },
        ],
    },
    {
        value: "dulich",
        label: "Du lịch",
        children: [
            { value: "dulich_bien", label: "Du lịch biển" },
            { value: "dulich_nui", label: "Du lịch núi" },
            { value: "dulich_trongnuoc", label: "Du lịch trong nước" },
            { value: "dulich_nuocngoai", label: "Du lịch nước ngoài" },
        ],
    },
    {
        value: "amthuc",
        label: "Ẩm thực",
        children: [
            { value: "amthuc_viet", label: "Món Việt" },
            { value: "amthuc_a", label: "Món Á" },
            { value: "amthuc_au", label: "Món Âu" },
            { value: "amthuc_ngot", label: "Đồ ngọt" },
            { value: "amthuc_caphe", label: "Cà phê" },
        ],
    },
    {
        value: "thethao",
        label: "Thể thao",
        children: [
            { value: "thethao_bongchuyen", label: "Bóng chuyền" },
            { value: "thethao_caulong", label: "Cầu lông" },
            { value: "thethao_chayboi", label: "Chạy bộ" },
            { value: "thethao_boiloi", label: "Bơi lội" },
            { value: "thethao_gym", label: "Gym" },
        ],
    },
    {
        value: "congnghe",
        label: "Công nghệ",
        children: [
            { value: "congnghe_laptrinh", label: "Lập trình" },
            { value: "congnghe_ai", label: "Trí tuệ nhân tạo" },
            { value: "congnghe_game", label: "Game" },
            { value: "congnghe_thietbi", label: "Điện thoại và thiết bị" },
        ],
    },
    {
        value: "sach",
        label: "Đọc sách",
        children: [
            { value: "sach_vanhoc", label: "Văn học" },
            { value: "sach_kynang", label: "Kỹ năng sống" },
            { value: "sach_truyentranh", label: "Truyện tranh" },
        ],
    },
];

// Giữ lại sở thích hợp lệ: bỏ mục nhỏ nếu nhóm cha không được chọn.
export function cleanInterests(selected) {
    const list = Array.isArray(selected) ? selected : [];
    const valid = [];
    interestOptions.forEach((opt) => {
        if (!list.includes(opt.value)) return;
        valid.push(opt.value);
        (opt.children || []).forEach((child) => {
            if (list.includes(child.value)) valid.push(child.value);
        });
    });
    return valid;
}

// Nhãn để hiển thị: nhóm có mục nhỏ được chọn thì chỉ hiện các mục nhỏ.
export function describeInterests(selected) {
    const list = cleanInterests(selected);
    const labels = [];
    interestOptions.forEach((opt) => {
        if (!list.includes(opt.value)) return;
        const kids = (opt.children || [])
            .filter((child) => list.includes(child.value))
            .map((child) => child.label);
        if (kids.length) labels.push(...kids);
        else labels.push(opt.label);
    });
    return labels;
}