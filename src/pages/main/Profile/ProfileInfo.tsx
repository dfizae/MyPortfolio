import { MESSAGE } from "../../../constants/Text";

// 프로필 카드 앞면의 기본 정보: 이름, 학력, 연락처, 이메일.
export default function ProfileInfo(){
    const messages = [MESSAGE.CERTIFICATE, MESSAGE.PHONENUMBER, MESSAGE.EMAIL];
    return(
        <>
            <div className="flex flex-col text-left gap-4 lg:gap-3">
                <p className="font-bold text-2xl md:text-3xl lg:text-2xl border-b-[3px] border-line text-ink pb-3 lg:pb-2">
                    {MESSAGE.NAME}
                </p>
                <ul className="flex flex-col gap-3 lg:gap-2">
                    {messages.map((message, i) => (
                        <li key={i} className="text-base lg:text-sm font-normal leading-[1.35] text-ink">
                            {message}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}