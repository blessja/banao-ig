"use client";
import React from "react";
import { Switch } from "../ui/switch";
import { Separator } from "../ui/separator";
interface SwitchOptionProps {
	data: {
		title: string;
		description: string;
	};
}

const func = (checked:boolean)=>{
	console.log(checked);
	
}
const SwitchOption: React.FC<SwitchOptionProps> = ({ data }) => {
	return (
		<div>
			<div className="py-4 flex justify-between items-center">
				<div>
					<p>{data.title}</p>
					<p className="text-xs text-gray-500">{data.description}</p>
				</div>
				<div>
					<Switch  />
				</div>
			</div>
			<Separator />
		</div>
	);
};

export default SwitchOption;
