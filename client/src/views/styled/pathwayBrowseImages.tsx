import React from "react";
import {
	Grid,
	Segment,
	Header,
	Label,
	Accordion,
	AccordionTitleProps,
	DropdownItemProps
} from "semantic-ui-react";

import { TypeInfoData, TypeComparision } from "../../utils/constants";

import { urlPathwayImage } from "../../utils/api";
import { AppImage } from "./image";
import { PlotBar } from "../plots/plot_bar";
import { GridColumn } from "./gridColumn";

interface Props {
	tumorType: string;
	pathwayId: string;
	barPlotData: TypeInfoData[];
	imageData: DropdownItemProps[];
}

interface State {
	activeIndex: string;
}

export class PathwayBrowseImages extends React.Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			activeIndex: this.props.imageData[0].value as string
		};
	}

	handleAccordianClick = (titleProps: AccordionTitleProps) => {
		titleProps.index === this.state.activeIndex
			? this.setState({ activeIndex: "" })
			: this.setState({ activeIndex: titleProps.index as string });
	};

	render() {
		return (
			<>
				{this.props.imageData.map(val => (
					<Grid.Row centered key={val.value as string}>
						<GridColumn>
							<Accordion fluid>
								<Accordion.Title
									active={
										this.state.activeIndex === val.value
									}
									index={val.value as string}
									onClick={(_, titleProps) =>
										this.handleAccordianClick(titleProps)
									}
								>
									<Segment>
										<Header as="h3" attached="top">
											<Label color={val.color1}>
												{val.arrtext[0]}
											</Label>{" "}
											{val.arrtext[1]}
											<Label color={val.color2}>
												{val.arrtext[2]}
											</Label>
											<Label>
												{this.props.tumorType}
											</Label>
										</Header>
										<small>click to expand</small>
									</Segment>
								</Accordion.Title>
								<Accordion.Content
									active={
										this.state.activeIndex === val.value
									}
								>
									<Segment attached>
										<AppImage
											src={urlPathwayImage({
												comparisionType: val.value as TypeComparision,
												...this.props
											})}
											alt={
												"comparision type: " +
												val.text +
												", tumor type: " +
												this.props.tumorType +
												", pathwayId: " +
												this.props.pathwayId
											}
										/>
									</Segment>
								</Accordion.Content>
							</Accordion>
						</GridColumn>
					</Grid.Row>
				))}
				<Grid.Row centered>
					<GridColumn>
						{this.props.barPlotData.length > 0 ? (
							<PlotBar {...this.props} />
						) : null}
					</GridColumn>
				</Grid.Row>
			</>
		);
	}
}
