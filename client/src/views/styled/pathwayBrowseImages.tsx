import React from "react";
import {
	Grid,
	Header,
	Label,
	AccordionTitleProps,
	DropdownItemProps,
	Tab,
	Menu,
	Icon,
	Segment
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
		const panes = this.props.imageData.map(val => {
			return {
				menuItem: (
					<Menu.Item key={val.text as string}>
						<Header as="h3">
							<Label color={val.color1}>{val.arrtext[0]}</Label>{" "}
							<small>{val.arrtext[1]}</small>
							<Label color={val.color2}>{val.arrtext[2]}</Label>
							<Label size="mini">{this.props.tumorType}</Label>
						</Header>
					</Menu.Item>
				),
				render: () => (
					<Tab.Pane attached={false}>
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
					</Tab.Pane>
				)
			};
		});

		return (
			<>
				<Grid.Row centered>
					<GridColumn>
						<Segment padded="very">
							<Header as="h3">
								<Icon name="chart bar" />
								Fold Change
							</Header>
							{this.props.barPlotData.length > 0 ? (
								<PlotBar {...this.props} />
							) : null}
						</Segment>
					</GridColumn>
				</Grid.Row>
				<Grid.Row centered>
					<GridColumn className="customtab">
						<Segment padded="very">
							<Header as="h3">
								<Icon name="image" />
								Pathway Image
							</Header>
							<Tab
								menu={{ secondary: true, pointing: true }}
								panes={panes}
							/>
						</Segment>
					</GridColumn>
				</Grid.Row>
			</>
		);
	}
}
