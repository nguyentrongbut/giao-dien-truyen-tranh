// ** Module
import ListComicFavorite from "@/modules/yeu-thich/ListComicFavorite";

export async function generateMetadata() {
    return {
        title: `Danh sách yêu thích - ztruyen.io.vn`,
        description: `Danh sách yêu thích của bạn tại ztruyen.io.vn`,
        robots: {
            index: false,
            follow: true,
        },
    };
}

const FavoritePage = () => {
    return <ListComicFavorite />;
};

export default FavoritePage;
