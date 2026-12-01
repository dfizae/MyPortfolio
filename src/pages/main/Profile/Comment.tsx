import { MESSAGE } from "../../../constants/Text";

// Profile 섹션 위쪽의 한마디 카드.
export default function ProfileComment(){

    return(
         <>
            <div className="w-full max-w-6xl">
                <div
                    className="shadow-lg rounded-2xl text-center bg-surface text-ink"
                >
                    <span
                        className="font-bold text-2xl md:text-3xl
                                   leading-normal py-8 md:py-10 whitespace-pre-line
                                   px-6 md:px-16 block"
                    >
                        {MESSAGE.COMMENT}
                    </span>
                </div>
            </div>
         </>
    );
}
