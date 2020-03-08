import React from "react";
import { Grid } from "semantic-ui-react";
import { Router, Switch, Route, Redirect } from "react-router-dom";

import { Home } from "./homepage";
import { PathwayImage } from "./imagepage";
import { ErrorPage } from "./errorpage";
import { Navbar } from "../components/navbar";

import { createBrowserHistory } from "history";
import { ROUTE_HOME, ROUTE_INFO, ROUTE_ERROR } from "../../utils/constants";

export const history = createBrowserHistory();

export const AppRouter = () => (
	<Grid stackable>
		<Navbar />
		<Router history={history}>
			<Switch>
				<Route exact path={ROUTE_HOME} component={Home} />
				<Route exact path={ROUTE_ERROR} component={ErrorPage} />
				<Route path={ROUTE_INFO} component={PathwayImage} />
				<Redirect from="*" to="/ui" />
			</Switch>
		</Router>
	</Grid>
);
