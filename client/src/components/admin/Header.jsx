import React from "react";
import { Button } from "../ui/button";
import { LogOut, Menu } from "lucide-react";
import { useDispatch } from "react-redux";
import { logoutUser } from "@/store/auth-slice";
import { toast } from "../ui/toast";

const AdminHeader = ({ setOpen }) => {
  const dispatch = useDispatch();

  function handleLogout() {
    dispatch(logoutUser()).then((data) => {
      console.log(data);
      if (data?.payload?.success) {
        toast.add({
          title: data?.payload?.message,
        });
      }
    });
  }

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-background border-b">
      <Button onClick={() => setOpen(true)} className="lg:hidden sm:block">
        <Menu />
        <span className="sr-only">Toggle Menu</span>
      </Button>
      <div className="flex flex-1  justify-center">
        <span className="text-2xl font-semibold">
          Welcome to Admin Dashboard
        </span>
      </div>
      <div className="flex justify-end">
        <Button
          onClick={handleLogout}
          className="inline-flex gap-2 items-center rounded-md px-4 py-2 text-sm font-medium shadow"
        >
          Logout <LogOut />
        </Button>
      </div>
    </header>
  );
};

export default AdminHeader;
