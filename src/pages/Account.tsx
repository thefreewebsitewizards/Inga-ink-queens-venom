import React, { useState } from 'react';

const Account: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden font-display">
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 md:px-10 lg:px-20 xl:px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col w-full flex-1">
            <main className="flex-1 mt-10">
              <div className="px-4 md:px-10">
                <div className="flex flex-wrap justify-between gap-3 p-4">
                  <div className="flex min-w-72 flex-col gap-3">
                    <p className="text-[#1b170d] dark:text-white text-5xl font-black leading-tight tracking-[-0.033em]">My Account</p>
                    <p className="text-[#9a804c] dark:text-[#a89d87] text-lg font-normal leading-normal">Access your account and view your order history.</p>
                  </div>
                </div>
                <div className="mt-8">
                  <div className="pb-3">
                    <div className="flex border-b border-[#e7dfcf] dark:border-[#2a2416] px-4 gap-8">
                      <button 
                        className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 ${
                          activeTab === 0 
                            ? 'border-b-primary text-[#1b170d] dark:text-white' 
                            : 'border-b-transparent text-[#9a804c] dark:text-[#a89d87]'
                        }`}
                        onClick={() => handleTabClick(0)}
                      >
                        <p className="text-base font-bold leading-normal tracking-[0.015em]">Login</p>
                      </button>
                      <button 
                        className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 ${
                          activeTab === 1 
                            ? 'border-b-primary text-[#1b170d] dark:text-white' 
                            : 'border-b-transparent text-[#9a804c] dark:text-[#a89d87]'
                        }`}
                        onClick={() => handleTabClick(1)}
                      >
                        <p className="text-base font-bold leading-normal tracking-[0.015em]">Register</p>
                      </button>
                      <button 
                        className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 ${
                          activeTab === 2 
                            ? 'border-b-primary text-[#1b170d] dark:text-white' 
                            : 'border-b-transparent text-[#9a804c] dark:text-[#a89d87]'
                        }`}
                        onClick={() => handleTabClick(2)}
                      >
                        <p className="text-base font-bold leading-normal tracking-[0.015em]">Order History</p>
                      </button>
                    </div>
                  </div>
                  <div className="py-8 px-4">
                    <div className={`grid gap-16 ${activeTab === 0 ? 'grid-cols-1 lg:grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'}`}>
                      {/* Login Tab */}
                      <div className={activeTab === 0 ? '' : 'hidden'}>
                        <h3 className="text-3xl font-bold text-[#1b170d] dark:text-white mb-6">Login to your account</h3>
                        <form className="space-y-6">
                          <div className="flex flex-col">
                            <label className="text-[#1b170d] dark:text-white text-base font-medium leading-normal pb-2" htmlFor="email">Email</label>
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-[#1b170d] dark:text-white focus:outline-0 focus:ring-0 border border-[#e7dfcf] dark:border-[#2a2416] bg-background-light dark:bg-background-dark focus:border-primary h-14 placeholder:text-[#9a804c] p-[15px] text-base font-normal leading-normal" id="email" placeholder="Enter your email" type="email" defaultValue=""/>
                          </div>
                          <div className="flex flex-col">
                            <label className="text-[#1b170d] dark:text-white text-base font-medium leading-normal pb-2" htmlFor="password">Password</label>
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-[#1b170d] dark:text-white focus:outline-0 focus:ring-0 border border-[#e7dfcf] dark:border-[#2a2416] bg-background-light dark:bg-background-dark focus:border-primary h-14 placeholder:text-[#9a804c] p-[15px] text-base font-normal leading-normal" id="password" placeholder="Enter your password" type="password" defaultValue=""/>
                          </div>
                          <button className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden h-14 px-4 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em]">
                            <span className="truncate">Login</span>
                          </button>
                        </form>
                      </div>
                      
                      {/* Register Tab */}
                      <div className={activeTab === 1 ? '' : 'hidden'}>
                        <h3 className="text-3xl font-bold text-[#1b170d] dark:text-white mb-6">Create a new account</h3>
                        <form className="space-y-6">
                          <div className="flex flex-col">
                            <label className="text-[#1b170d] dark:text-white text-base font-medium leading-normal pb-2" htmlFor="reg-name">Full Name</label>
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-[#1b170d] dark:text-white focus:outline-0 focus:ring-0 border border-[#e7dfcf] dark:border-[#2a2416] bg-background-light dark:bg-background-dark focus:border-primary h-14 placeholder:text-[#9a804c] p-[15px] text-base font-normal leading-normal" id="reg-name" placeholder="Enter your full name" type="text" defaultValue=""/>
                          </div>
                          <div className="flex flex-col">
                            <label className="text-[#1b170d] dark:text-white text-base font-medium leading-normal pb-2" htmlFor="reg-email">Email</label>
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-[#1b170d] dark:text-white focus:outline-0 focus:ring-0 border border-[#e7dfcf] dark:border-[#2a2416] bg-background-light dark:bg-background-dark focus:border-primary h-14 placeholder:text-[#9a804c] p-[15px] text-base font-normal leading-normal" id="reg-email" placeholder="Enter your email" type="email" defaultValue=""/>
                          </div>
                          <div className="flex flex-col">
                            <label className="text-[#1b170d] dark:text-white text-base font-medium leading-normal pb-2" htmlFor="reg-password">Password</label>
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-[#1b170d] dark:text-white focus:outline-0 focus:ring-0 border border-[#e7dfcf] dark:border-[#2a2416] bg-background-light dark:bg-background-dark focus:border-primary h-14 placeholder:text-[#9a804c] p-[15px] text-base font-normal leading-normal" id="reg-password" placeholder="Choose a password" type="password" defaultValue=""/>
                          </div>
                          <button className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden h-14 px-4 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em]">
                            <span className="truncate">Register</span>
                          </button>
                        </form>
                      </div>
                      
                      {/* Order History Tab */}
                      <div className={activeTab === 2 ? '' : 'hidden'}>
                        <h3 className="text-3xl font-bold text-[#1b170d] dark:text-white mb-6">Your Order History</h3>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-sm text-[#1b170d] dark:text-white">
                            <thead className="text-xs text-[#9a804c] dark:text-[#a89d87] uppercase bg-[#f3efe7] dark:bg-[#2a2416]">
                              <tr>
                                <th className="px-6 py-3" scope="col">Order Number</th>
                                <th className="px-6 py-3" scope="col">Date</th>
                                <th className="px-6 py-3" scope="col">Total</th>
                                <th className="px-6 py-3" scope="col">Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="bg-background-light dark:bg-background-dark border-b border-[#e7dfcf] dark:border-[#2a2416]">
                                <th className="px-6 py-4 font-medium whitespace-nowrap" scope="row">#QV12345</th>
                                <td className="px-6 py-4">2023-10-27</td>
                                <td className="px-6 py-4">$1,250.00</td>
                                <td className="px-6 py-4">Shipped</td>
                              </tr>
                              <tr className="bg-background-light dark:bg-background-dark border-b border-[#e7dfcf] dark:border-[#2a2416]">
                                <th className="px-6 py-4 font-medium whitespace-nowrap" scope="row">#QV12344</th>
                                <td className="px-6 py-4">2023-09-15</td>
                                <td className="px-6 py-4">$850.50</td>
                                <td className="px-6 py-4">Delivered</td>
                              </tr>
                              <tr className="bg-background-light dark:bg-background-dark">
                                <th className="px-6 py-4 font-medium whitespace-nowrap" scope="row">#QV12343</th>
                                <td className="px-6 py-4">2023-08-01</td>
                                <td className="px-6 py-4">$2,500.00</td>
                                <td className="px-6 py-4">Delivered</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </main>
            <footer className="mt-20 border-t border-[#f3efe7] dark:border-[#2a2416] px-4 md:px-10 py-10 text-center text-[#9a804c] dark:text-[#a89d87]">
              <p>© 2023 Queen's Venom. All rights reserved.</p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;