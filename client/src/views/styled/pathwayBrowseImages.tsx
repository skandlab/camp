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

import { AppImage } from "./image";
import { PlotBar } from "../plots/plotBar";
import { GridColumn } from "./gridColumn";
import { InterfaceExpression } from "../../utils/interfaces";
import { TypeComparision } from "../../utils/constants";
import { requestImage } from "../../utils/backendRequests";

interface Props {
	currentPathwayOption: DropdownItemProps;
	currentTumorOption: DropdownItemProps;
	data_barplot: InterfaceExpression[];
	imageData: DropdownItemProps[];
}

interface State {
	activeIndex: string;
}

const AnimatedArrowDown = () => (
	<Container textAlign="center" as="a" href="#map">
		Pathway Maps
		<br />
		<motion.div
			animate={{
				y: [0, 2, 5, 7, 10, 7, 5, 2, 0]
			}}
			transition={{
				duration: 1,
				loop: 2,
				repeatDelay: 1
			}}
		>
			<Icon name="arrow down" />
		</motion.div>
	</Container>
);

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
							<Label size="mini">
								{this.props.currentTumorOption.text}
							</Label>
						</Header>
					</Menu.Item>
				),
				render: () => (
					<Tab.Pane attached={false}>
						<AppImage
							src={requestImage(
								val.value as TypeComparision,
								this.props.currentPathwayOption.value as string,
								this.props.currentTumorOption.text as string
							)}
							alt={
								"comparision type: " +
								val.text +
								", tumor type: " +
								this.props.currentTumorOption.text +
								", pathwayId: " +
								this.props.currentPathwayOption.value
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
							{this.props.data_barplot.length > 0 ? (
								<>
									<PlotBar {...this.props} />
									<AnimatedArrowDown />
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
