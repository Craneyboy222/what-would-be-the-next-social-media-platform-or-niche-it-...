import React, { useState } from 'react';
import { Transition } from '@headlessui/react';
import { XIcon } from '@heroicons/react/solid';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children, title }) => {
  return (
    <Transition show={isOpen} enter="transition ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="transition ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
        <section className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
          <div className="w-screen max-w-md">
            <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
              <header className="px-4 py-6 bg-gray-800 sm:px-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium text-white" id="slide-over-title">
                    {title}
                  </h2>
                  <div className="ml-3 h-7 flex items-center">
                    <button type="button" className="bg-gray-800 rounded-md text-gray-200 hover:text-white focus:outline-none focus:ring-2 focus:ring-white" onClick={onClose}>
                      <span className="sr-only">Close panel</span>
                      <XIcon className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </header>
              <div className="relative flex-1 py-6 px-4 sm:px-6">
                {children}
              </div>
            </div>
          </div>
        </section>
      </div>
    </Transition>
  );
};

export default Drawer;