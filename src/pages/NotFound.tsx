import { useTranslation } from 'react-i18next';

function NotFound() {
    const {t} = useTranslation();
    return (
        <div className='w-full min-h-[200px] flex justify-center items-center'>
            {t("common.notFound")}
        </div>
    )
}

export default NotFound;