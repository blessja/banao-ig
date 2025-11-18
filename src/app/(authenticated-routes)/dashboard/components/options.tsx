"use client";

import { useToast } from "@/components/ui/use-toast";
import { getToken } from "@/services/getToken";
import { deleteSingleHiring } from "@/services/hiring";
import { deleteHiring } from "@/store/slices/hiringSlice";
import { MainState } from "@/store/store";
import { CustomSpinner } from "@/svg";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import { FC, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useDispatch, useSelector } from "react-redux";

interface optionsProps {
	hiringGroupId: number | undefined;
	updateLoading: (arg: boolean) => void;
}

const Options: FC<optionsProps> = ({ hiringGroupId, updateLoading }) => {
	const thisGroup = useSelector((state: MainState) => state.hiringSlice).find(
		(obj) => obj.id === hiringGroupId
	);

	// const [token, setToken] = useState(getToken());
	const { toast } = useToast();
	const router = useRouter();
	const dispatch = useDispatch();
	const optionsRef = useRef<HTMLDivElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const [show, setShow] = useState<boolean>(false);
	const [popupPos, setPopupPos] = useState<{top: number, left: number} | null>(null);
	const toggleShow = () => {
		if (!show && buttonRef.current) {
			const rect = buttonRef.current.getBoundingClientRect();
			setPopupPos({
				top: rect.bottom + 8, // 8px gap
				left: rect.right - 180, // align right edge, width=180px
			});
		}
		setShow((prev) => !prev);
	};
	const onEdit = () => {
		if (thisGroup) {
			router.push(`/dashboard/${thisGroup.id}/edithiringgroup`);
		}
	};

	const onOpen = () => {
		if (thisGroup) {
			router.push(`/dashboard/${thisGroup.id}`);
		}
	};
	const [loading, setLoading] = useState(false);
	const onDelete = async () => {
		setLoading(true);
		updateLoading(true);
		if (hiringGroupId) {
			try {
				const response = await deleteSingleHiring(hiringGroupId);
				dispatch(deleteHiring(hiringGroupId));
				toast({
					variant: "success",
					description: "Hiring group deleted successfully",
				});
			} catch (error) {
				toast({
					variant: "destructive",
					description: "Some error occurred, hiring flow not deleted",
				});
			}
		}
		updateLoading(false);
		setLoading(false);
	};

	useEffect(() => {
		const outsideClickHandler = (e: MouseEvent) => {
			if (
				optionsRef.current &&
				!optionsRef.current.contains(e.target as Node)
			) {
				setShow(false);
			}
		};
		window.addEventListener("mousedown", outsideClickHandler);
		return () => {
			window.removeEventListener("mousedown", outsideClickHandler);
		};
	}, []);
		return (
			<div
				ref={optionsRef}
				className="w-16 h-14 px-4 bg-white border-b border-zinc-100 flex-col justify-center items-start gap-1 inline-flex"
			>
				<div className="w-8 h-8 relative">
					<button
						ref={buttonRef}
						onClick={toggleShow}
						className="w-8 h-8 left-0 top-0 flex justify-center items-center absolute bg-white rounded-lg border border-zinc-100 hover:bg-gray-100"
					>
						<EllipsisVerticalIcon className="text-slate-900 size-6" />
					</button>
									{show && popupPos && createPortal(
										<div
											onMouseDown={e => e.stopPropagation()}
											onClick={e => e.stopPropagation()}
											style={{
												position: "fixed",
												top: popupPos.top,
												left: popupPos.left,
												zIndex: 9999,
											}}
											className="flex flex-col py-2 bg-white border border-gray-200 rounded-lg shadow-xl min-w-[180px]"
										>
							<button
								onClick={onEdit}
								className="w-44 h-12 px-4 py-3.5 justify-start items-center gap-2 inline-flex"
								disabled
							>
								<p
									className={
										"text-sm font-normal font-inter leading-tight text-gray-400"
									}
								>
									Edit
								</p>
							</button>
							<button
								onClick={onDelete}
								className="w-44 h-12 px-4 py-3.5 justify-start items-center gap-2 inline-flex hover:bg-indigo-50"
							>
								<p
									className={
										"text-sm font-normal font-inter leading-tight text-red-600"
									}
								>
									{
										loading
										? <div className="h-[18px] w-36 flex justify-center items-center">
											<CustomSpinner/>
										</div>
										: "Delete"
									}
								</p>
							</button>
						</div>,
						document.body
					) }
				</div>
			</div>
		);
};

export default Options;
