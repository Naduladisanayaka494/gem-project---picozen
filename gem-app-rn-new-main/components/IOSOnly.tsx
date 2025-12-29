import {ReactNode} from 'react';
import {Platform} from 'react-native';

export const IOSOnly = ({children}: { children: ReactNode }) => {
    return Platform.OS === 'ios' ? <>{children}</> : null;
};
