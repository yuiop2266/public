import React, { useState } from 'react';
import Login from './Login';
import Signin from './SignIn';
import TabMenu from '../../components/TabMenu';
import { useTranslation } from 'react-i18next';

function AuthMain() {
    const {t} = useTranslation();
    const [tabIndex, setTabIndex] = useState(0);

  const tabs = [
    { label: t("auth.tab.login") },
    { label: t("auth.tab.register") },
  ];

    return (
        <div className='block min-h-[calc(100% - 71px)]'>
            <div className='bg-white p-6 mx-auto min-w-[300px] max-w-[700px] w-full flex flex-col items-center gap-4'>
                <div className='flex flex-col items-center'>
                    <p>{t("auth.welcome")}</p>
                    <p>{t("auth.description")}</p>
                </div>
                <div className='w-full'>
                    <TabMenu
                        tabs={tabs}
                        value={tabIndex}
                        onChange={(index) => {
                        setTabIndex(index);
                        }}
                    />
                </div>
                <div>
                    {
                        tabIndex === 0 ? <Login /> : <Signin />
                    }
                </div>
            </div>
        </div>
        
    )
}

export default AuthMain;