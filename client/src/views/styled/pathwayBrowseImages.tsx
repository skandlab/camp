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
	Segment,
	Container
} from "semantic-ui-react";
import { motion } from "framer-motion";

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
								<>
									<PlotBar {...this.props} />
									<Container
										textAlign="center"
										as="a"
										href="#map"
									>
										Pathway Maps
										<br />
										<motion.div
											animate={{
												y: [0, 2, 5, 7, 10, 7, 5, 2, 0],
												scale: [
													1,
													1,
													1,
													1.5,
													2,
													1.5,
													1,
													1,
													1
												]
											}}
											transition={{
												duration: 1,
												loop: 5,
												repeatDelay: 1
											}}
										>
											<Icon name="arrow down" />
										</motion.div>
									</Container>
								</>
							) : null}
						</Segment>
					</GridColumn>
				</Grid.Row>
				<Grid.Row centered>
					<GridColumn>
						<Segment id="map" padded="very">
							<Header as="h3">
								<Icon name="image" />
								Pathway Image
							</Header>
							<Tab panes={panes} />
						</Segment>
					</GridColumn>
				</Grid.Row>
			</>
		);
	}
}
