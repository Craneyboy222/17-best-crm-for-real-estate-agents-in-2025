import React from 'react';
import { Menu as HeadlessMenu } from '@headlessui/react';

interface MenuItem {
  label: string;
  action: () => void;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <HeadlessMenu as="div" className="relative inline-block text-left">
      <div>
        <HeadlessMenu.Button className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
          Options
        </HeadlessMenu.Button>
      </div>

      <HeadlessMenu.Items className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
        <div className="py-1">
          {items.map((item, index) => (
            <HeadlessMenu.Item key={index}>
              {({ active }) => (
                <button
                  onClick={item.action}
                  className={`$ {
                    active ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
                  } block px-4 py-2 text-sm`}
                >
                  {item.label}
                </button>
              )}
            </HeadlessMenu.Item>
          ))}
        </div>
      </HeadlessMenu.Items>
    </HeadlessMenu>
  );
};

export default Menu;
