"use client";

import Button from "@/components/Button/Button";
import SecondaryDropdown from "@/components/Dropdown/SecondaryDropdown";
import SearchBar from "@/components/Search/SearchBar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/components/ui/use-toast";
import { HiringGroup } from "@/lib/interfaces";
import { cn } from "@/lib/utils";
import { editHiring, getSingleHiring } from "@/services/hiring";
import { getRoles } from "@/services/role";
import { addHiring, updateHiring } from "@/store/slices/hiringSlice";
import { MainState } from "@/store/store";
import { CustomLoader, CustomSpinner, RadioIcon, RippleLoader } from "@/svg";
import {
	BuildingOfficeIcon,
	MapPinIcon,
	SquaresPlusIcon,
	XMarkIcon,
} from "@heroicons/react/24/outline";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Role } from "../../../../../../constants";

const sampleExperiences = [
	{ value: "0-1", label: "0-1 years" },
	{ value: "1-2", label: "1-2 years" },
	{ value: "2-3", label: "2-3 years" },
	{ value: "3-4", label: "3-4 years" },
];

const sampleLocations = [
	{ value: "Remote", label: "Remote" },
	{ value: "New York", label: "New York" },
	{ value: "Delhi", label: "Delhi" },
	{ value: "Kolkata", label: "Kolkata" },
	{ value: "Bangalore", label: "Bangalore" },
	{ value: "Hyderabad", label: "Hyderabad" },
	{ value: "Pune", label: "Pune" },
	{ value: "Chennai", label: "Chennai" },
	{ value: "Vishakhapatnam", label: "Vishakhapatnam" },
	{ value: "Gurgaon", label: "Gurgaon" },
];

function Page() {
	const dispatch = useDispatch();
	const router = useRouter();
	const {groupId} = useParams();
	const { toast } = useToast();
	const allHirings = useSelector((state: MainState) => state.hiringSlice);

	const [loading, setLoading] = useState(false);
	const [allRoles, setRoles] = useState<Role[]>([]);
	const [role, setRole] = useState<Role | null>();
	const [search, setSearch] = useState<string>("");
	const [data, setData] = useState({
		expereince: "-",
		location: "-",
		groupname: "",
	});
	const [roleLoading, setRoleLoading] = useState(false);
	const updateData = (value: string, name: keyof typeof data) => {
		console.log("value", value);
		setData((prev) => ({ ...prev, [name]: value }));
	};
	const roleSearch = (str: string) => {
		setSearch(str);
	};

	useEffect(() => {
		const fetchRoles = async () => {
			setRoleLoading(true);
			try {
				const data = await getRoles();
				setRoles(data ?? []);
			} catch (error) {
				console.error("Error fetching roles:", error);
			} finally {
				setRoleLoading(false);
			}
		};

		fetchRoles();
	}, []);

	const filteredRoles = allRoles.filter((role) => {
		const roleName = role.role_name ? role.role_name.toLowerCase() : "";

		const nameMatches = roleName.includes(search.toLowerCase());

		return nameMatches;
	});

	useEffect(() => {
		if (role)
			setData((prev) => ({
				...prev,
				groupname: `${role?.role_name} ${data.expereince} ${data.location}`,
			}));
	}, [role, data.expereince, data.location]);

	const closeAndGoBack = () => {
		router.replace("/dashboard");
	};

	const thisGroup = allHirings.find((obj) => obj.id === Number(groupId));

	const fetchCurrentGroup = async () => {
		setLoading(true);
		let id: any = groupId;
		try {
			const data = await getSingleHiring(id);
			if (data && data.hiring_group) {
				let dispatchableData = {
					...data.hiring_group,
					rounds: data.hiring_group?.round_details?.rounds || [],
				};
				if (thisGroup) {
					dispatchableData = {
						...dispatchableData,
						role_id: thisGroup.role_id,
					};
					dispatch(updateHiring(dispatchableData));
				} else {
					dispatch(addHiring(dispatchableData));
				}
			} else {
				console.log("Not Found");
			}
		} catch (error) {
			console.error("Error fetching hiring groups:", error);
		} finally {
			setLoading(false);
		}
	};

	const editHiringGroup = async () => {
		setLoading((prev)=>true);
		if (!role) {
			toast({ description: "Please select a role", variant: "destructive" });
			return;
		}
		if (data.expereince === "-") {
			toast({
				description: "Please add experience to the hiring group",
				variant: "destructive",
			});
			return;
		}
		if (data.location === "-") {
			toast({
				description: "Please select a location",
				variant: "destructive",
			});
			return;
		}
		if (data.groupname.length === 0) {
			toast({
				description: "Please add a name to the hiring group",
				variant: "destructive",
			});
			return;
		}

		const hiringData: any= {
			role: role.id.toString(), // it is a number but as per api doc it should be string
			experience: data.expereince ,
			location: data.location ,
			groupId: groupId,
		}

		try {
			
			const response = await editHiring({
				experience: hiringData.experience,
				location: hiringData.location,
				role: hiringData.role,
				groupId: hiringData.groupId
			});
			

			console.log("response", response);

			if(response.status === "error"){
				toast({ description: response.message, variant: "destructive" });
				return;
			} else {

				toast({ description: response.message, variant: "success" });

				dispatch(updateHiring({
					id: Number(groupId),
					role: role.role_name,
					role_id: role.id,
					experience: data.expereince,
					location: data.location,
					group_name: data.groupname,
				}));
	
				// dispatch(addRound({ hiringId:, round: { id: Date.now() } }));

				fetchCurrentGroup();
	
				router.replace("/dashboard");

			}

		} catch (error) {
			console.error(error);
		} finally {
			setLoading((prev)=>false);
		}
	};

	useEffect(() => {
		console.log("allHirings", allHirings);
		console.log("groupId", groupId);
		const thisGroup = allHirings.find((obj) => obj.id === Number(groupId));
		console.log("thisGroup", thisGroup);
		if(thisGroup?.role_id !== undefined){
			const temp:string = thisGroup?.role ? thisGroup?.role : "";
			const thisRole : Role | undefined = {
				id: thisGroup?.role_id,
				role_name:temp,
				skills: [],
			}
			console.log("thisRole", thisRole);
			setRole(thisRole);
		}
		setData({
			expereince: thisGroup?.experience || "-",
			location: thisGroup?.location || "-",
			groupname: thisGroup?.group_name || "",
		});
	},[allHirings, groupId])
	
	

	//Edit
	return (

		<div className="py-6 px-18 2xl:px-[calc(50vw-720px+4.5rem)] relative">
			{(loading) && <RippleLoader/>}
			<div className="flex justify-between">
				<h3 className="heading-3-bold pb-6">Edit Hiring Group</h3>
				<div className="size-8">
					<button className="fixed" onClick={closeAndGoBack}>
						<XMarkIcon className="size-8 text-slate-900" />
					</button>
				</div>
			</div>
			<div className="flex justify-between items-start gap-6">
				<div className="flex flex-col w-[55.55%] bg-white p-6 rounded-lg border border-gray-200 gap-8">
					<div className="flex flex-col w-full gap-4">
						<Label htmlFor="picture" className="heading-5-bold">
							Select a Role
						</Label>
						<SearchBar
							disabled={true}
							onSearchChange={roleSearch}
							placeholder="Search for a role"
							initialValue={search}
						/>
					</div>
					<div className="flex flex-col gap-4 ">
						<p className="sub-13 px-md font-bold text-sm">
							All roles ({filteredRoles.length})
						</p>
						<ScrollArea className="h-72 flex gap-4 flex-col">
							{roleLoading
							? <div className="h-72 flex justify-center items-center">
						    	<CustomLoader/>
						    </div> 
							:filteredRoles.map((obj, i) => (
								<div
									key={i}
									className={cn(
										"flex px-3 py-2 my-2 justify-start items-center rounded-lg border border-zinc-200 gap-3",
										role?.id === obj.id ? "bg-blue-50" : "bg-white"
									)}
								>
									<button>
										<RadioIcon
											checked={role?.id === obj.id}
											className={cn(
												"size-6",
												role?.id === obj.id ? "text-slate-800" : "text-gray-300"
											)}
										/>
									</button>
									<div className="flex flex-col gap-1">
										<p className="text-slate-800 text-sm font-medium font-inter leading-tight tracking-tight">
											{obj.role_name}
										</p>
										{/* <p className="text-gray-600 text-xs font-medium font-inter leading-[0.875rem]">
                      {obj.skills
                        .slice(0, 3)
                        .map(
                          (str, i, arr) =>
                            `${str}${arr.length - 1 === i ? "" : ","} `
                        )}
                      {obj.skills.length > 3 && "and more"}
                    </p> */}
									</div>
								</div>
							))}
						</ScrollArea>
					</div>
				</div>



				<div className="flex flex-col w-[44.45%] bg-white p-6 rounded-lg border border-gray-200 gap-8 z-0 top-36">
					<div className="flex flex-col gap-4">
						<p className="heading-5-bold">
							Hiring for:{" "}
							{allRoles && role !== null
								? role?.role_name
								: search.length > 0
								? search
								: "Select a role"}
						</p>
						<div className="flex flex-col gap-3">
							<div className="flex flex-col gap-2 relative z-[2]">
								<SecondaryDropdown
									title="Experience"
									Icon={BuildingOfficeIcon}
									options={sampleExperiences}
									handleSelection={(str) => {
										updateData(str.concat(" years"), "expereince");
									}}
									selectedValue={data.expereince}
								/>
							</div>
							<div className="flex flex-col gap-2 relative z-[1]">
								<SecondaryDropdown
									title="Location"
									Icon={MapPinIcon}
									options={sampleLocations}
									handleSelection={(str) => {
										updateData(str, "location");
									}}
									selectedValue={data.location}
									hinderOverflow= {true}
								/>
							</div>
							<div className="flex flex-col gap-2 relative z-[0]">
								<p className="text-slate-800 text-sm leading-tight font-normal font-inter">
									Group Name
								</p>
								<div className="relative w-full">
									<SquaresPlusIcon className="w-5 h-5 absolute top-1/2 -translate-y-1/2 left-4 text-slate-800" />
									<Input
										value={data.groupname}
										onChange={(e) => updateData(e.target.value, "groupname")}
										className="pl-11"
									/>
								</div>
							</div>
						</div>
					</div>
					<div className="relative inline-block group">
					<Button
                            variant="cubic"
                            onClick={editHiringGroup}
                            className="relative peer active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800 "
                          >
                            <span className="absolute inset-0 overflow-hidden">
                              <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-140"></span>
                            </span>
						{
                            loading 
                            ? <div className="h-[18px] flex justify-center items-center">
                                <CustomSpinner/>
                            </div>
                            : "Edit Hiring Group"
                        }
					</Button>
					<button
             className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
             id="shadow-button"
           ></button>
		   </div>
				</div>
			</div>
		</div>


	);
}

export default Page;
