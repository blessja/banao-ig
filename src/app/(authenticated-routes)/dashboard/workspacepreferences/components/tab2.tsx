"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";
import SearchBar from "@/components/Search/SearchBar";
import { ChevronDownIcon, EllipsisVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  changeWorkspaceMemberRole,
  getWorkspaceMembers,
} from "@/services/workspace";
import { RippleLoader } from "@/svg";
import Page from "@/app/(public)/(Workplace)/invitePeople/page";
import InviteMembersModal from "./modals/InviteMembersModal";
import { useToast } from "@/components/ui/use-toast";
const Tab2 = () => {
  const [members, setMembers] = useState([
    { id: 0, name: "", email: "", role: "" },
  ]);
  const [modals, setModals] = useState({
    inviteModal: false,
  });
  const openInviteModal = () =>
    setModals((prev) => ({ ...prev, inviteModal: true }));
  const closeInviteModal = () =>
    setModals((prev) => ({ ...prev, inviteModal: false }));
  const availableRoles = ["Owner", "Admin", "Tech Lead", "HR", "BA", "BD"];
  const [showDropdown, setShowDropdown] = useState(false);
  const [workspaceId, setWorkspaceId] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [userRole, setUserRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuVisibleIndex, setMenuVisibleIndex] = useState<number | null>(null);
  const [secondMenuVisibleIndex, setSecondMenuVisibleIndex] = useState<
    number | null
  >(null); // For second menu visibility
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const availableFilterRoles = ["All", "Owner", "Tech Lead", "HR"];
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const { toast } = useToast();
  const toggleDropdown = () => setShowDropdown((prev) => !prev);
  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setShowDropdown(false);
    }
    setMenuVisibleIndex(null);
    setSecondMenuVisibleIndex(null);
  };
  const updateMembers = async () => {
    try {
      setLoading(true);
      const data = await getWorkspaceMembers();
      setWorkspaceId(data.woekspace.workspace_detail.workspace_id);
      setMembers(data?.workspace_members);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };
  const updateMemberRole = async (
    member_id: any,
    workspace_id: any,
    role: any
  ) => {
    try {
      setLoading(true);
      const data = await changeWorkspaceMemberRole(
        member_id,
        workspace_id,
        role
      );
      if (data && data.status === "success") {
        setMembers((member) => {
          let updatedRoleMembers = member.map((person) => {
            if (person?.id == member_id) {
              person.role = role;
              return person;
            }
            return person;
          });
          return updatedRoleMembers;
        });
      }
      setLoading(false);
      setMenuVisibleIndex(null);
      setSecondMenuVisibleIndex(null);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };
  useEffect(() => {
    updateMembers();
  }, []);
  // Extract user role from local storage
  useEffect(() => {
    const storedRole = localStorage.getItem("user_role");
    if (storedRole) {
      setUserRole(storedRole);
    }
  }, []);

  const focusedIndexRef = useRef(focusedIndex);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!showDropdown) return;

    if (e.key === "ArrowDown") {
      setFocusedIndex((prev) => (prev + 1) % availableFilterRoles.length);
      e.preventDefault();
    } else if (e.key === "ArrowUp") {
      setFocusedIndex(
        (prev) =>
          (prev - 1 + availableFilterRoles.length) % availableFilterRoles.length
      );
      e.preventDefault();
    } else if (e.key === "Enter" || e.key === " ") {
      console.log(focusedIndex);
      handleRoleSelection(availableFilterRoles[focusedIndexRef.current]);
      e.preventDefault();
    } else if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };
  useEffect(() => {
    focusedIndexRef.current = focusedIndex;
  }, [focusedIndex]);
  useEffect(() => {
    if (showDropdown) {
      setFocusedIndex(0); // Reset focus
      window.addEventListener("keydown", handleKeyDown);
    } else {
      window.removeEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showDropdown]);

  useEffect(() => {
    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);
  const handleRoleSelection = (role: string) => {
    setSelectedRole(role);
    setShowDropdown(false);
  };
  const filteredMembers =
    members &&
    members?.filter(
      (member) =>
        (selectedRole === "All" || member.role === selectedRole) &&
        (member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.email.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  const toggleMenu = (index: number) => {
    setMenuVisibleIndex(menuVisibleIndex === index ? null : index);
    setSecondMenuVisibleIndex(null);
  };
  const toggleSecondMenu = (index: number) => {
    setSecondMenuVisibleIndex(secondMenuVisibleIndex === index ? null : index);
  };
  return (
    <>
      <div className="bg-gray-100">
        {loading && <RippleLoader />}
        <div className="max-w-screen-xl mx-auto">
          <div className="flex justify-between items-end gap-4 w-full bg-gray-100">
            <div className="flex gap-3">
              {/* Search Bar */}
              <div className="flex mt-4">
                <div>
                  <p className="text-sm ms-1 pb-2 text-gray-700">Search</p>
                  <SearchBar
                    placeholder="Search Member"
                    className="bg-white"
                    onSearchChange={(searchTerm) => setSearchTerm(searchTerm)}
                  />
                </div>
              </div>
              {/* Filters Button */}
              <div className="inline-flex mt-4 flex-col gap-1 relative">
                <p className="text-sm ms-1 pb-1 text-gray-700">Role</p>
                <button
                  onClick={toggleDropdown}
                  className="w-20 h-9 px-2 bg-white rounded-lg shadow border border-stone-300"
                >
                  <div className="flex justify-between">
                    <p className="text-neutral-400 text-sm mr-1">
                      {selectedRole}
                    </p>
                    <ChevronDownIcon className="w-4 h-4 text-neutral-400" />
                  </div>
                </button>
                {/* Dropdown Menu */}
                {showDropdown && (
                  <div
                    ref={dropdownRef}
                    className="absolute top-full mt-2 w-48 bg-white shadow-lg border border-gray-200 rounded-lg z-50"
                  >
                    {availableFilterRoles.map((role, index) => (
                      <div
                        key={role}
                        onClick={() => handleRoleSelection(role)}
                        className={`p-2 hover:bg-gray-100 cursor-pointer  ${
                          focusedIndex === index ? "bg-gray-100" : ""
                        }`}
                      >
                        <p className="text-gray-700 text-xs">{role}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div>
              <div className="inline-block group relative">
                <Button
                  //@ts-ignore
                  variant="cubic"
                  onClick={openInviteModal}
    className="relative peer z-[1] active:bg-[#F8F8F8] active:left-[0.18rem] active:top-[0.18rem] overflow-visible py-3.5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white w-auto border text-slate-800"
                >
                  <span className="absolute inset-0 overflow-hidden">
                    <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                  </span>
                  <p>Invite Members</p>
                </Button>
                <button
className="absolute inset-0 peer-active:bg-white h-9 w-full bg-black border border-slate-800 z-0 rounded-lg shadow-lg group-hover:top-[0.53rem] group-hover:left-[0.313rem] top-[0.46rem] left-[0.25rem]"
                  id="shadow-button"
                ></button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center bg-gray-100">
          <section className="max-w-[81rem] h-full bg-white rounded-lg inline-flex w-[90vw] mt-6 mb-60">
            <div className="border border-gray-200 w-full rounded-lg">
              <table className="w-full border-collapse">
                <thead className="border-b border-gray-200 text-sm font-bold">
                  <tr>
                    <th className="w-[35%] border-gray-200 rounded-tl-lg p-4 ml-1 flex items-start gap-2">
                      <Checkbox
                        checkClass="size-5"
                        className="size-5 border-zinc-200 data-[state=checked]:border-blue-500"
                      />
                      <p>Members</p>
                    </th>
                    <th className="w-[50%] border-l border-r border-gray-200 p-4 text-left">
                      Role
                    </th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers?.map(({ name, email, role, id }, index) => (
                    <tr
                      key={index}
                      className="border-b last:border-b-0 relative group hover:bg-[#FAFBFB]"
                    >
                      <td className="pl-5 flex items-center gap-2">
                        <Checkbox
                          checkClass="size-5"
                          className="size-5 border-zinc-200 data-[state=checked]:border-blue-500"
                        />
                        <div className="flex-col gap-1">
                          <Link href="#" className="text-black sub-13px-md">
                            {name}
                          </Link>
                          <p className="sub-12px-md">{email}</p>
                        </div>
                      </td>
                      <td className="p-4 text-sm text-gray-800 text-left">
                        <div className="relative w-[83px]">
                          <select
                            value={role}
                            onChange={(e) => {
                              if (userRole !== "Owner") {
                                console.log(
                                  "Only Owners can change roles.",
                                  userRole
                                );
                                toast({
                                  variant: "destructive",
                                  description: "Only Owners can change roles.",
                                });
                                return;
                              }
                              updateMemberRole(id, workspaceId, e.target.value);
                            }}
                            // disabled={userRole !== "Owner"}
                            className={`w-full appearance-none rounded-md px-2 py-1 text-sm cursor-pointer focus:outline-none ${
                              role === "Owner"
                                ? "text-[#1B4AEF] font-medium"
                                : role === "HR"
                                ? "text-teal-600 font-medium"
                                : "bg-gray-50 border border-gray-200"
                            }`}
                            style={
                              role === "Owner"
                                ? {
                                    background: "#2970EA1A",
                                    border: "1px solid",
                                  }
                                : role === "HR"
                                ? {
                                    background: "#75FB4C1A",
                                    border: "1px solid #14B8A6",
                                  }
                                : {}
                            }
                          >
                            {availableRoles.map((roleOption) => (
                              <option
                                key={roleOption}
                                value={roleOption}
                                className="text-xs text-gray-800 bg-white"
                              >
                                {roleOption}
                              </option>
                            ))}
                          </select>
                          <ChevronDownIcon
                            className={`absolute right-2 top-1/2 transform -translate-y-1/2 w-3 h-3 pointer-events-none ${
                              role === "Owner"
                                ? "text-[#1B4AEF]"
                                : role === "HR"
                                ? "text-teal-600"
                                : "text-gray-600"
                            }`}
                          />
                        </div>
                      </td>
                      {/* <td className="relative">
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 hidden group-hover:flex bg-white border border-gray-200 p-1 rounded-md shadow-md cursor-pointer mr-2">
                          <EllipsisVertical
                            className="w-4 h-4 text-gray-600"
                            onClick={() => toggleMenu(index)}
                          />
                        </div>
                        {menuVisibleIndex === index && (
                          <div
                            ref={menuRef}
                            className="absolute right-0 top-full mt-2 w-44 bg-white shadow-lg border border-gray-200 rounded-lg z-10"
                          >
                            <div
                              className="flex justify-between hover:bg-gray-100 p-3 "
                              onClick={() => toggleSecondMenu(index)}
                            >
                              <div className=" cursor-pointer text-sm">
                                Change Role to
                              </div>
                              <ChevronDownIcon className=" cursor-pointer text-sm -rotate-90" />
                            </div>
                            {
                              role !== "Owner"
                              &&
                              <div className="p-3 hover:bg-gray-100 cursor-pointer text-red-600 text-sm">
                                Remove Member
                              </div>
                            }
                            {secondMenuVisibleIndex === index && (
                              <div className="absolute left-44 top-0 w-24 bg-white border border-gray-200 rounded-lg shadow-lg">
                                {
                                  availableRoles.map((role) => (
                                    <div
                                      key={role}
                                      onClick={() => { updateMemberRole(id, workspaceId, role) }}
                                      className="p-3 hover:bg-gray-100 cursor-pointer text-xs">
                                      {role}
                                    </div>
                                  ))
                                }
                              </div>
                            )}
                          </div>
                        )}
                      </td> */}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
        {modals.inviteModal && (
          <InviteMembersModal closeFunc={closeInviteModal} />
        )}
      </div>
    </>
  );
};
export default Tab2;
