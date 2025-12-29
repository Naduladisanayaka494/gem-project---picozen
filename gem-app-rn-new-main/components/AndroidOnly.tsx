import {ReactNode} from 'react';
import {Platform} from 'react-native';

export const AndroidOnly = ({children}: { children: ReactNode }) => {
    return Platform.OS === 'android' ? <>{children}</> : null;
};