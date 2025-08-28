import React from 'react'
import { useSelector } from 'react-redux'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

export const UserCard = ({user}) => {
   const {users} = useSelector((state) => state.usersPage)

   return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', alignItems: 'center', marginTop:'20px' }}>
      {users.map((user) => (
        <Card key={user.id} sx={{ maxWidth: 345 }}>
          <CardActionArea>
            <CardMedia
              component="img"
              height="350px"
              image={user.photos.large ? user.photos.large : 'https://st4.depositphotos.com/20524830/25923/i/450/depositphotos_259237742-stock-photo-user-raster-icon-rounded-flat.jpg'}
              alt={user.name}
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {user.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                 {"No description available."}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </div>
  );
}

 