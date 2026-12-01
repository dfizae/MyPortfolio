import { MESSAGE } from "../../../constants/Text";

// 프로필 카드 앞면의 기본 정보: 이름, 학력, 연락처, 이메일.
export default function ProfileInfo(){
    const messages = [MESSAGE.CERTIFICATE, MESSAGE.PHONENUMBER, MESSAGE.EMAIL];
    return(
        <>
            <div className="flex flex-col text-left gap-4">
                <p className="font-bold text-2xl md:text-3xl border-b-[3px] border-line text-ink pb-3">
                    {MESSAGE.NAME}
                </p>
                <ul className="flex flex-col gap-3">
                    {messages.map((message, i) => (
                        <li key={i} className="text-base font-normal leading-[1.35] text-ink">
                            {message}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}